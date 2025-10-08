import { Fragment, useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog"
import { Progress } from "../ui/progress"
import { Stepper, StepperIndicator, StepperItem, StepperSeparator, StepperTrigger } from "../ui/stepper"
import LogoAmazon from "../logoAmazon/LogoAmazon"
import { AlertTriangle, CircleCheck } from "lucide-react"
import { formatCurrencyBRL } from "@/utils/formatNumber"
import { useDashboardFinancial } from "@/contexts/DashboardContext"
import { Input } from "../ui/input"
import { formatCurrencyBRLMask } from "@/utils/dashboardUtils"
import NotRetroactive from "../notRetroactiveSales/NotRetroactive"
import useDashboardHook from "@/hooks/useDashboardHook"
import { useToast } from "@/hooks/use-toast";
import { Button } from "../ui/button"
import ModalWarning from "../modalWarning/ModalWarning"

interface StepperModalProps {
    open: boolean
    setOpen: (open: boolean) => void
    token: string
    sellerId: string
    progress: number
}

export default function StepperDashModalLoading({ open, setOpen, token, sellerId, progress }: StepperModalProps) {
    const [step, setStep] = useState(1)
    const [openWarning, setOpenWarning] = useState(false)
    const { products, refetchFinancialSeller, refetchDataSeller, isLoadingStock, financialData, sellerDataUser } = useDashboardFinancial()
    const { updateSellerData, updateOneProductStock } = useDashboardHook()
    const [inputValues, setInputValues] = useState<{ asin: string; value: string }[]>([]);
    const { toast } = useToast()


    const handleInputChange = (asin: string, value: string) => {
        setInputValues(prev =>
            prev.some(entry => entry.asin === asin)
                ? prev.map(entry => (entry.asin === asin ? { ...entry, value } : entry))
                : [...prev, { asin, value }]
        );
    };

    const updateCost = async () => {
        const allItems = products.map((item) => {
            const filled = inputValues.find((input) => input.asin === item.asin);
            return {
                asin: item.asin,
                value: filled?.value ?? "",
            };
        });

        for (const item of allItems) {
            let cost = parseFloat(item.value);
            if (isNaN(cost)) cost = 0;

            try {
                await updateOneProductStock(token, sellerId, item.asin, undefined, cost / 100);
            } catch (error) {
                console.error(`Erro ao atualizar ASIN ${item.asin}`, error);
            }
        }

        await updateSellerData(token, sellerId, {
            fillingCost: true,
            searchRetroactiveOrders: true
        })

        setInputValues([]);
        refetchFinancialSeller()
        refetchDataSeller()
        setOpen(false);
        localStorage.removeItem("orderFetch")

        if (products.length === 0) {
            toast({
                variant: "default",
                title: "Concluído",
                description: "Sua conexão foi concluída",
            });
        } else {
            toast({
                variant: "default",
                title: "Concluído",
                description: "Todos os custos foram atualizados.",
            });
        }
    };

    useEffect(() => {
        if (progress === 100) setStep(2)
    }, [progress, step])
    return (
        <Dialog open={open} onOpenChange={(value) => {
            if (value === false) {
                setOpen(false);
            }
        }}>
            <DialogContent className="w-full max-w-3xl flex flex-col justify-center border-gray-500 rounded-3xl">
                {step !== 1 && (
                    <DialogHeader>
                        <DialogTitle>Conecte sua loja</DialogTitle>
                        <DialogDescription>Preencha as informações e finalize sua integração</DialogDescription>
                    </DialogHeader>
                )}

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
                {
                    step === 1 && (
                        <div className="flex flex-col gap-2 p-8 justify-center items-center">
                            <LogoAmazon />

                            <h1 className="font-bold text-2xl">Conectando sua conta</h1>

                            <Progress value={progress} />

                            <p className="text-center">Aguarde o carregamento finalizar para passar para a próxima etapa, esse processo demora um pouco, pois estamos acessando todo o seu histórico de vendas anterior para ter o calculo das vendas retroativas.</p>
                        </div>
                    )
                }

                {step === 2 && (
                    <>
                        {isLoadingStock ? (
                            <div className="w-full flex justify-center items-center">
                                <div className="relative h-16 w-16 flex items-center justify-center text-[#FFB800]">
                                    <div className="absolute inset-0 rounded-full border-2 border-t-[#FFB800] border-l-transparent border-b-transparent border-r-transparent animate-spin"></div>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="w-full flex-col flex items-center justify-center gap-4">
                                    {products.length > 0 && sellerDataUser?.hasBeforeOrders? (
                                        <div>
                                            <div className="py-6 px-10 border w-full border-yellow-400 rounded-3xl flex items-center justify-center gap-4 bg-yellow-100/10 text-white">
                                                <div>
                                                    <AlertTriangle className="h-14 w-14 text-yellow-400" />
                                                </div>

                                                <div>
                                                    <h1 className="font-bold text-white">ATENÇÃO!</h1>
                                                    <p className="text-xs">
                                                        Seu faturamento total antes da conexão é de {
                                                            formatCurrencyBRL(financialData?.dashboard.revenue ?? 0)
                                                        } com um total de {
                                                            financialData?.dashboard.salesCount ?? 0
                                                        } unidades vendidas, sendo {products.length} produtos diferentes e por isso preencha o custo dos produtos para todos os cálculos ficarem corretos.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="w-full mt-4">
                                                <table className="w-full border-collapse">
                                                    <thead className="sticky top-0 z-10 bg-black">
                                                        <tr className="text-xs text-white">
                                                            <th className="text-start w-[320px] py-3 px-2">Nome</th>
                                                            <th className="py-3 px-2">VENDAS</th>
                                                            <th className="py-3 px-2">VALOR UNITÁRIO</th>
                                                            <th className="py-3 px-2">FATURAMENTO</th>
                                                            <th className="py-3 px-2">CUSTO UNITÁRIO</th>
                                                        </tr>
                                                    </thead>
                                                </table>


                                                <div className="w-full max-h-[300px] overflow-y-auto thin-scrollbar">
                                                    <table className="w-full mt-4 border-collapse overflow-hidden">
                                                        <tbody>
                                                            {products && products
                                                                .filter(item => item.orderItems?.length > 0)
                                                                .map((item, index) => {
                                                                    const asin = item?.asin ?? "";
                                                                    const orderItem = item.orderItems?.[0];

                                                                    return (
                                                                        <tr key={index}>
                                                                            <td colSpan={4}>
                                                                                <div className="rounded-xl border border-white/20 bg-card flex items-center overflow-hidden mb-4">
                                                                                    <div className="flex items-center gap-2 p-4 w-full">
                                                                                        <img
                                                                                            src={item.details ? item.details.image : ""}
                                                                                            alt={""}
                                                                                            className="h-14 w-14 object-cover rounded-md"
                                                                                        />
                                                                                        <p className="font-semibold w-[200px] truncate">
                                                                                            {item.details ? item.details.name : item.name ? item.name : "Sem título"}
                                                                                        </p>
                                                                                        <div className="text-center flex-1">
                                                                                            {item._count.orderItems ?? 0}
                                                                                        </div>
                                                                                        <div className="text-center flex-1">
                                                                                            {orderItem ? formatCurrencyBRL(orderItem.price) : "—"}
                                                                                        </div>
                                                                                        <div className="text-center flex-1">
                                                                                            {orderItem ? formatCurrencyBRL(orderItem.price * item._count.orderItems) : "—"}
                                                                                        </div>
                                                                                        <div className="flex justify-center flex-1">
                                                                                            <Input
                                                                                                className="bg-transparent border-b-white/30 w-14 rounded-none p-0 m-0"
                                                                                                placeholder="Custo"
                                                                                                value={formatCurrencyBRLMask(
                                                                                                    inputValues.find((input) => input.asin === asin)?.value || ""
                                                                                                )}
                                                                                                onChange={(e) =>
                                                                                                    handleInputChange(asin, e.target.value.replace(/\D/g, ""))
                                                                                                }
                                                                                            />
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </td>
                                                                        </tr>
                                                                    );
                                                                })}

                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="w-full flex flex-col gap-2 items-center justify-center">
                                            <NotRetroactive link="https://lottie.host/5754b0da-790a-44e2-b72f-2f836052715e/O4rgUJvFVZ.lottie" />
                                            <h1 className="text-2xl font-bold -mt-10">Não encontramos vendas!</h1>
                                            <p className="text-md text-center text-foreground/60 w-[60%]">Não foi possível encontrar vendas na sua conta, toque no botão abaixo e conclua a sua conexão.</p>
                                        </div>
                                    )}
                                </div>

                                <div className={`flex gap-2 items-center ${!sellerDataUser?.hasBeforeOrders ? "justify-center" : "justify-end"} w-full`}>
                                    {products.length === 0  || !sellerDataUser?.hasBeforeOrders? (
                                        <Button
                                            className="bg-green-500 hover:bg-green-600 text-black w-[250px] rounded-xl flex gap-2 items-center mb-6"
                                            onClick={updateCost}
                                        >
                                            Concluir conexão
                                            <CircleCheck className="w-4 h-4 text-black" />
                                        </Button>
                                    ) : (<>
                                        <Button
                                            className="bg-yellow-500 hover:bg-yellow-600 text-white"
                                            onClick={() => setOpenWarning(true)}
                                        >
                                            Pular Etapa
                                        </Button>

                                        <Button
                                            className="bg-green-500 hover:bg-green-600 text-white"
                                            onClick={() => setOpenWarning(true)}
                                        >
                                            Enviar pedidos
                                        </Button>
                                    </>
                                    )}
                                </div>
                            </>
                        )}
                    </>
                )
                }

                <ModalWarning
                    open={openWarning}
                    setOpen={setOpenWarning}
                    updateCost={updateCost}
                />
            </DialogContent >
        </Dialog >
    )
}