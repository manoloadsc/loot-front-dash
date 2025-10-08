import { useState, Fragment, useEffect } from "react";
import { Dialog, DialogHeader, DialogContent, DialogDescription, DialogTitle } from "../ui/dialog";
import { Form, Formik } from "formik";
import { initialValues } from "./form/initialValues";
import { validationSchema } from "./form/validationSchema";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Stepper, StepperIndicator, StepperItem, StepperSeparator, StepperTrigger } from "../ui/stepper";
import { Values } from "@/screens/private/dashboard/Dashboard";
import useDashboardHook from "@/hooks/useDashboardHook";
import { formatCNPJ } from "@/utils/formatCnpj";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress"
import LogoAmazon from "../logoAmazon/LogoAmazon";
import { useDashboardFinancial } from "@/contexts/DashboardContext";
import { formatCurrencyBRLMask } from "@/utils/dashboardUtils";

interface StepperModalProps {
    setOpen: (item: boolean) => void
    open: boolean
    token: string
    sellerId: string
    progress: number
}


export default function StepperDashModalUpdateSeller({ open, setOpen, token, sellerId, progress }: StepperModalProps) {
    const [step, setStep] = useState(2)
    const { updateSellerData } = useDashboardHook()
    const { sellerDataUser, refetchDataSeller } = useDashboardFinancial()
    const { toast } = useToast()

    useEffect(() => {
        if (sellerDataUser?.name) {
            setStep(3)
        }
    }, [sellerDataUser])

    useEffect(() => {
        if (progress === 100 && step === 3) setStep(4)
    }, [progress, step])

    const updateInfoSeller = async (values: Values, {
        resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }) => {
        const formatedValues: Values = {
            ...values,
            sellerFee: (Number(values.sellerFee) / 100)
        }

        try {
            const response = await updateSellerData(token, sellerId, formatedValues)
            if (response?.status === 200) {
                setOpen(false);
                toast({
                    variant: "default",
                    title: "Dados atualizado",
                    description: "Preenchimento de dados concluído",
                });
                refetchDataSeller()
            }
        } catch (error) {
            console.log(error)
        } finally {
            resetForm()
        }
    }

    return (
        <Dialog open={open} onOpenChange={(value) => {
            if (value === false) {
                setOpen(false);
            }
        }}>
            <DialogContent className="w-full max-w-3xl flex flex-col justify-center border-gray-500 rounded-3xl" onEscapeKeyDown={(e) => e.preventDefault()}
                onPointerDownOutside={(e) => e.preventDefault()}>
                <DialogHeader>
                    <DialogTitle>Conecte sua loja</DialogTitle>
                    <DialogDescription>Preencha as informações e finalize sua integração</DialogDescription>
                </DialogHeader>
                <Stepper value={step} onValueChange={setStep} className="flex items-center justify-between w-full mb-8">
                    {[1, 2].map((s, index, arr) => {
                        const isCompleted = s < step
                        return (
                            <Fragment key={s}>
                                <StepperItem step={s} className="flex items-center" disabled={s === 1}>
                                    <StepperTrigger disabled>
                                        <StepperIndicator />
                                    </StepperTrigger>
                                </StepperItem>

                                {index < arr.length - 1 && (
                                    <StepperSeparator
                                        className="h-0.5 flex-1 mx-2"
                                        data-state={isCompleted ? "completed" : "inactive"}
                                    />
                                )}
                            </Fragment>
                        )
                    })}
                </Stepper>

                {step === 2 && (
                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={updateInfoSeller}
                    >
                        {({
                            handleBlur,
                            values,
                            errors,
                            touched,
                            handleChange,
                            setFieldValue

                        }) => {
                            return (
                                <Form id="form-shop" className="flex flex-col w-full gap-2">
                                    <div className="flex gap-2">
                                        <div className="flex-1">
                                            <p>Nome da Empresa</p>
                                            <Input
                                                className="border rounded-full border-foreground/30 bg-card"
                                                placeholder="Nome da Empresa"
                                                name="name"
                                                value={values.name}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />

                                            {errors.name && touched.name ? (
                                                <p style={{ color: "red", fontSize: 14 }}>
                                                    {errors.name}
                                                </p>
                                            ) : (
                                                <p> </p>
                                            )}
                                        </div>

                                        <div className="flex-1">
                                            <p>CNPJ</p>
                                            <Input
                                                className="border rounded-full border-foreground/30 bg-card"
                                                placeholder="CNPJ"
                                                name="document"
                                                value={formatCNPJ(values.document)}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />

                                            {errors.document && touched.document ? (
                                                <p style={{ color: "red", fontSize: 14 }}>
                                                    {errors.document}
                                                </p>
                                            ) : (
                                                <p> </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <div className="flex-1">
                                            <p>Imposto %</p>
                                            <Input
                                                className="border rounded-full border-foreground/30 bg-card"
                                                placeholder="Ex: 4"
                                                name="buyerFee"
                                                type="number"
                                                value={values.buyerFee}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />

                                            {errors.buyerFee && touched.buyerFee ? (
                                                <p style={{ color: "red", fontSize: 14 }}>
                                                    {errors.buyerFee}
                                                </p>
                                            ) : (
                                                <p> </p>
                                            )}
                                        </div>

                                        <div className="flex-1">
                                            <p>Frete em envios Amazon Logística Própria</p>
                                            <Input
                                                className="border rounded-full border-foreground/30 bg-card"
                                                placeholder="Ex: 4"
                                                name="sellerFee"
                                                value={formatCurrencyBRLMask(values.sellerFee)}
                                                onChange={(e) => {
                                                    const onlyNumbers = e.target.value.replace(/\D/g, "");
                                                    setFieldValue("sellerFee", onlyNumbers);
                                                }}
                                                // value={values.sellerFee}
                                                // onChange={handleChange}
                                                onBlur={handleBlur}
                                            />

                                            {errors.sellerFee && touched.sellerFee ? (
                                                <p style={{ color: "red", fontSize: 14 }}>
                                                    {errors.sellerFee}
                                                </p>
                                            ) : (
                                                <p> </p>
                                            )}
                                        </div>
                                    </div>
                                </Form>
                            )
                        }}
                    </Formik>
                )}
                {
                    step === 3 && (
                        <div className="flex flex-col gap-2 p-8 justify-center items-center">
                            <LogoAmazon />

                            <h1 className="font-bold text-2xl">Conectando sua conta</h1>

                            <Progress value={progress} />

                            <p className="text-center">Aguarde o carregamento finalizar para passar para a próxima etapa, esse processo demora um pouco, pois estamos acessando todo o seu histórico de vendas anterior para ter o calculo das vendas retroativas.</p>
                        </div>
                    )
                }

                <div className="w-full flex justify-end">
                    <Button
                        type="submit"
                        form={step === 2 ? "form-shop" : undefined}
                        className="bg-green-500 hover:bg-green-600 text-white"
                    >
                        Continuar
                    </Button>
                </div>

            </DialogContent>
        </Dialog >
    )
}