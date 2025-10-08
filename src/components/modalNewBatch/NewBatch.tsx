import { DialogDescription } from "@radix-ui/react-dialog";
import { DialogContent, Dialog, DialogTitle } from "../ui/dialog";
import imgTeste from "@/assets/TestProduct.png";
import { Form, Formik } from "formik";
import { Input } from "../ui/input";
import { initialValues } from "./form/initialValues";
import { validationSchema } from "./form/validationSchema";
import { Button } from "../ui/button";
import useDashboardHook from "@/hooks/useDashboardHook";
import { useEffect, useState } from "react";
import { formatCurrencyBRL } from "@/utils/formatNumber";
import { SellerProduct } from "@/types/dashboardTypes";
import { toast } from "@/hooks/use-toast";
import { formatCurrencyBRLMask } from "@/utils/dashboardUtils";
import { Switch } from "../ui/switch";

interface NewBatchProps {
    open: boolean
    setOpen: (value: boolean) => void
    token: string,
    asin: string,
    sellerId: string
    setSelectedAsin: (value: string) => void
    getStockData: () => void
}

export interface ProductFormValues {
    additionalCost: number | string;
    title: string;
    quantityPurchased: number;
    skuInternal?: string;
    cost: number | string;
    haveInstallmentFee: boolean;
}

export default function NewBatch({ open, setOpen, asin, sellerId, token, setSelectedAsin, getStockData }: NewBatchProps) {
    const { createBatch, connectBatch, getOneStockProduct, updateOneProductStock } = useDashboardHook()
    const [product, setProduct] = useState<SellerProduct | null>(null)

    const getOneProduct = async () => {
        const response = await getOneStockProduct(token, asin, sellerId)
        setProduct(response?.data)
    }

    const createNewBatch = async (values: ProductFormValues, {
        resetForm,
        setSubmitting
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }) => {

        const formatedValues: ProductFormValues = {
            ...values,
            cost: (Number(values.cost) / 100),
            additionalCost: (Number(values.additionalCost) / 100)
        }

        try {
            const response = await updateOneProductStock(token, sellerId, product?.asin ?? "", values.skuInternal)
            if (response?.status === 200) {
                const response = await createBatch(token, sellerId, formatedValues, product?.asin ?? "", product?.orderItems?.[0]?.price ?? 0)
                if (response?.status === 201 || response?.status === 200) {
                    const response = await connectBatch(sellerId, token, product?.asin ?? "")
                    if (response?.status === 200) {
                        setOpen(false)
                        toast({
                            title: "Lote criado com sucesso!",
                            description: "O lote foi criado e vinculado ao produto.",
                        })
                        getStockData()
                    }
                }
            }
        } catch (error: any) {
            if (error.status === 409) {
                toast({
                    title: "Sku interno ja existe!",
                    description: "O lote não foi criado.",
                })
            }
        } finally {
            resetForm()
            setSubmitting(false)
            setSelectedAsin("")
        }
    }

    useEffect(() => {
        if (asin) {
            getOneProduct()
        }
    }, [asin])

    return (
        <Dialog onOpenChange={setOpen} open={open}>
            <DialogContent className="
            w-full max-w-3xl border border-foreground/30">
                <DialogTitle className="text-xl font-bold">
                    Criar novo lote
                </DialogTitle>
                <DialogDescription className="text-sm -mt-4">
                    Adicione todas as informações e crie um novo lote.
                </DialogDescription>

                {product ? (
                    <div className="flex w-full flex-col mb-4">
                        <div className="flex justify-between items-center bg-card rounded-xl py-2 px-4 border border-foreground/30">
                            <div className="flex gap-2 items-center">
                                <img
                                    src={product.details.image}
                                    alt="Produto"
                                    className="h-14 w-14 object-cover rounded-md"
                                />
                                <div>
                                    <p className="font-semibold w-[200px] truncate">
                                        {product.details.name}
                                    </p>
                                    <p className="text-xs">{product.asin}</p>
                                </div>
                            </div>

                            <div>
                                <h1>{product.orderItems?.[0]
                                    ? formatCurrencyBRL(product.orderItems[0].price) : 0}</h1>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex w-full flex-col mb-4">
                        <div className="flex justify-between items-center bg-card rounded-xl py-2 px-4 border border-gray-400">
                            <div className="flex gap-2 items-center">
                                <img
                                    src={imgTeste}
                                    alt="Produto"
                                    className="h-14 w-14 object-cover rounded-md"
                                />
                                <div>
                                    <p className="font-semibold w-[200px] truncate">
                                        Carregando...
                                    </p>
                                    <p className="text-xs">Carregando...</p>
                                </div>
                            </div>

                            <div>
                                <h1>R$Carregando...</h1>
                            </div>
                        </div>
                    </div>
                )}

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={createNewBatch}
                    enableReinitialize
                >
                    {({
                        handleBlur,
                        values,
                        errors,
                        touched,
                        handleChange,
                        isSubmitting,
                        setFieldValue
                    }) => {
                        return (
                            <Form id="form-shop" className="flex flex-col w-full gap-4">
                                <div className="flex gap-2">
                                    <div className="flex-1">
                                        <p>Custo do Produto</p>
                                        <Input
                                            className="border rounded-xl border-foreground/30 bg-card"
                                            placeholder="Custo do Produto"
                                            name="cost"
                                            value={formatCurrencyBRLMask(values.cost)}
                                            onChange={(e) => {
                                                const onlyNumbers = e.target.value.replace(/\D/g, "");
                                                setFieldValue("cost", onlyNumbers);
                                            }}
                                        />

                                        {errors.cost ? (
                                            <p style={{ color: "red", fontSize: 14 }}>
                                                {errors.cost}
                                            </p>
                                        ) : (
                                            <p> </p>
                                        )}
                                    </div>

                                    <div className="flex-1">
                                        <p>Custos Adicionais</p>
                                        <Input
                                            className="border rounded-xl border-foreground/30 bg-card"
                                            placeholder="Custos Adicionais"
                                            name="additionalCost"
                                            value={formatCurrencyBRLMask(values.additionalCost)}
                                            onChange={(e) => {
                                                const onlyNumbers = e.target.value.replace(/\D/g, "");
                                                setFieldValue("additionalCost", onlyNumbers);
                                            }}
                                            onBlur={handleBlur}
                                        />

                                        {errors.additionalCost && touched.additionalCost ? (
                                            <p style={{ color: "red", fontSize: 14 }}>
                                                {errors.additionalCost}
                                            </p>
                                        ) : (
                                            <p> </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <div className="flex-1">
                                        <p>Nome do Lote</p>
                                        <Input
                                            className="border rounded-xl border-foreground/30 bg-card"
                                            placeholder="Ex: 4"
                                            name="title"
                                            value={values.title}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                        />

                                        {errors.title && touched.title ? (
                                            <p style={{ color: "red", fontSize: 14 }}>
                                                {errors.title}
                                            </p>
                                        ) : (
                                            <p> </p>
                                        )}
                                    </div>

                                    <div className="flex-1">
                                        <p>Quantidade de Compra</p>
                                        <Input
                                            className="border rounded-xl border-foreground/30 bg-card"
                                            placeholder="Quantidade comprada"
                                            type="number"
                                            name="quantityPurchased"
                                            value={values.quantityPurchased}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                        />

                                        {errors.quantityPurchased && touched.quantityPurchased ? (
                                            <p style={{ color: "red", fontSize: 14 }}>
                                                {errors.quantityPurchased}
                                            </p>
                                        ) : (
                                            <p> </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <div className="flex-1">
                                        <p>SKU Interno</p>
                                        <Input
                                            className="border rounded-xl border-foreground/30 bg-card"
                                            placeholder="Sku Interno"
                                            name="skuInternal"
                                            value={values.skuInternal}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                        />

                                        {errors.skuInternal && touched.skuInternal ? (
                                            <p style={{ color: "red", fontSize: 14 }}>
                                                {errors.skuInternal}
                                            </p>
                                        ) : (
                                            <p> </p>
                                        )}
                                    </div>

                                    <div>
                                        <p>Taxa de Parcelamento</p>
                                        <div className="w-full flex justify-center mt-1">
                                            <Switch
                                                checked={values.haveInstallmentFee}
                                                onCheckedChange={(checked) => setFieldValue("haveInstallmentFee", checked)}
                                                className="h-6"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-between w-full">
                                    <Button
                                        onClick={() => setOpen(false)}
                                        className="bg-red-500"
                                        type="button"
                                    >
                                        Cancelar
                                    </Button>

                                    <Button
                                        className="bg-green-500"
                                        type="submit"
                                        disabled={isSubmitting}
                                    >
                                        Vincular
                                    </Button>
                                </div>
                            </Form>
                        )
                    }}
                </Formik>
            </DialogContent>
        </Dialog>
    )
}