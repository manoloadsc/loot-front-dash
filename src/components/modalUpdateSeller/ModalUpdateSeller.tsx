import { Dialog, DialogHeader, DialogContent, DialogTitle, DialogDescription } from "../ui/dialog";
import { Form, Formik } from "formik";
import { Input } from "../ui/input";
import { formatCNPJ } from "@/utils/formatCnpj";
import { formatCurrencyBRLMask } from "@/utils/dashboardUtils";
import { validationSchema } from "./form/validationSchema";
import { useDashboardFinancial } from "@/contexts/DashboardContext";
import { Button } from "../ui/button";
import useDashboardHook from "@/hooks/useDashboardHook";
import { Values } from "@/screens/private/dashboard/Dashboard";
import { toast } from "@/hooks/use-toast";

interface Props {
    setOpen: (value: boolean) => void
    open: boolean
}

export default function ModalUpdateSeller({ open, setOpen }: Props) {
    const { sellerDataUser, token, sellerId, refetchDataSeller } = useDashboardFinancial()
    const { updateSellerData } = useDashboardHook()

    const initialValues = {
        name: sellerDataUser?.name ?? "",
        document: sellerDataUser?.document ?? "",
        buyerFee: sellerDataUser?.buyerFee ?? 0,
        sellerFee: sellerDataUser ? String(sellerDataUser.sellerFee * 100) : ""
    }

    const updateData = async (values: Values) => {
        const formatedValues: Values = {
            ...values,
            sellerFee: (Number(values.sellerFee) / 100)
        }
        const res = await updateSellerData(token, sellerId, formatedValues)
        if (res?.status === 200) {
            setOpen(false)
            toast({
                variant: "default",
                title: "Dados Atualizados",
                description: "Dados Atualizados com sucesso",
            });
            refetchDataSeller()
        }

    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="min-w-[50%] border-foreground/30">
                <DialogHeader>
                    <DialogTitle>Editar dados da Loja</DialogTitle>
                    <DialogDescription>Editando os dados atuais da sua loja!</DialogDescription>
                </DialogHeader>
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={(values) => {
                        updateData(values)
                    }}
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
                            <Form id="form-shop" className="flex flex-col w-full gap-4">
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <p>Nome da Empresa</p>
                                        <Input
                                            className="border rounded-xl border-foreground/30 bg-card"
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
                                            className="border rounded-xl border-foreground/30 bg-card"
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

                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <p>Imposto %</p>
                                        <Input
                                            className="border rounded-xl border-foreground/30 bg-card"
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
                                        <p>Frete em envios Logística Própria</p>
                                        <Input
                                            className="border rounded-xl border-foreground/30 bg-card"
                                            placeholder="Ex: 4"
                                            name="sellerFee"
                                            value={formatCurrencyBRLMask(values.sellerFee)}
                                            onChange={(e) => {
                                                const onlyNumbers = e.target.value.replace(/\D/g, "");
                                                setFieldValue("sellerFee", onlyNumbers);
                                            }}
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

                                <div className="flex justify-end gap-4">
                                    <Button className="bg-red-500 w-[180px]">Cancelar</Button>
                                    <Button className="bg-green-500 w-[180px]" type="submit">Editar</Button>
                                </div>
                            </Form>
                        )
                    }}
                </Formik>
            </DialogContent>
        </Dialog>
    )
}