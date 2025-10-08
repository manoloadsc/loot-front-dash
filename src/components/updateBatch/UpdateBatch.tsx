import { DialogDescription } from "@radix-ui/react-dialog";
import { DialogContent, Dialog, DialogTitle } from "../ui/dialog";
import imgTeste from "@/assets/TestProduct.png";
import { Form, Formik } from "formik";
import { Input } from "../ui/input";
import { validationSchema } from "./form/validationSchema";
import { Button } from "../ui/button";
import useDashboardHook, { BatchFilters } from "@/hooks/useDashboardHook";
import { useEffect, useState } from "react";
import { formatCurrencyBRL } from "@/utils/formatNumber";
import { SellerProduct } from "@/types/dashboardTypes";
import { toast } from "@/hooks/use-toast";
import { formatCurrencyBRLMask } from "@/utils/dashboardUtils";
import { ProductFormValues } from "../modalNewBatch/NewBatch";
import { Switch } from "../ui/switch";

interface UpdateBatchBatchProps {
    open: boolean
    setOpen: (value: boolean) => void
    token: string,
    asin: string,
    sellerId: string
    setSelectedAsin: (value: string) => void
    getStockData: () => void
    batchId: string
}


export default function UpdateBatch({ open, setOpen, asin, sellerId, token, setSelectedAsin, getStockData, batchId }: UpdateBatchBatchProps) {
    const { getBatches, getOneStockProduct, updateBatch } = useDashboardHook()
    const [product, setProduct] = useState<SellerProduct | null>(null)
    const [batch, setBatch] = useState<ProductFormValues | null>(null)

    const initialValues = {
        additionalCost: "",
        title: "",
        quantityPurchased: 0,
        cost: "",
        haveInstallmentFee: false
    };

    const getOneProduct = async () => {
        const response = await getOneStockProduct(token, asin, sellerId)
        setProduct(response?.data)
    }

    const getBatchesByid = async () => {
        const filters: BatchFilters = {
            sellerId,
            id: batchId
        }

        const response = await getBatches(token, filters.id, filters.sellerId)
        if (response?.status === 200) {
            const data = response.data.batches[0]
            setBatch({
                additionalCost: Math.round(data.additionalCost * 100),
                cost: Math.round(data.cost * 100),
                title: data.title,
                quantityPurchased: data.quantityPurchased,
                haveInstallmentFee: data.haveInstallmentFee
            })
        }
    }

    const updateOneBatch = async (values: ProductFormValues, {
        resetForm,
        setSubmitting
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }) => {
        const formatedValues: ProductFormValues = {
            ...values,
            cost: (Number(values.cost) / 100),
            additionalCost: (Number(values.additionalCost) / 100)
        }
        try {
            const response = await updateBatch(token, sellerId, batchId, formatedValues)
            if (response?.status === 200) {
                toast({
                    title: "Lote editado com sucesso!",
                    description: "O lote foi editado e vinculado ao produto.",
                })
                getStockData()
                setSelectedAsin("")
                setOpen(false)
            }
        } catch (error) {
            console.log(error)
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

    useEffect(() => {
        if (batchId && open) {
            getBatchesByid()
        }
    }, [batchId, open])

    return (
        <Dialog onOpenChange={setOpen} open={open}>
            <DialogContent className="
            w-full max-w-3xl border border-foreground/30">
                <DialogTitle>
                    Editar lote
                </DialogTitle>
                <DialogDescription>
                    Editar lote de produtos.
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
                    enableReinitialize
                    initialValues={batch || initialValues}
                    validationSchema={validationSchema}
                    onSubmit={updateOneBatch}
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
                                            className="border rounded-full border-foreground/30 bg-card"
                                            placeholder="Custo do Produto"
                                            name="cost"
                                            value={formatCurrencyBRLMask(String(values.cost))}
                                            onChange={(e) => {
                                                const onlyNumbers = e.target.value.replace(/\D/g, "");
                                                setFieldValue("cost", onlyNumbers);
                                            }}
                                            onBlur={handleBlur}
                                        />

                                        {errors.cost && touched.cost ? (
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
                                            className="border rounded-full border-foreground/30 bg-card"
                                            placeholder="Custos Adicionais"
                                            name="additionalCost"
                                            value={formatCurrencyBRLMask(String(values.additionalCost))}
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
                                            className="border rounded-full border-foreground/30 bg-card"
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
                                            className="border rounded-full border-foreground/30 bg-card"
                                            placeholder="Quantidade comprada"
                                            type="number"
                                            name="quantityPurchased"
                                            value={values.quantityPurchased}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            disabled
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
                                        Editar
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