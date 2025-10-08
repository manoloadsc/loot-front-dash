import NewBatch from "@/components/modalNewBatch/NewBatch";
import NoHaveProduct from "@/components/noHaveProducts/noHaveProducts";
import SkeletonMySales from "@/components/skeletonDashboard/skeletonMySales";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useDashboardProduct } from "@/contexts/DashboardContextProducts";
import { getFulfillmentLabel, getStatusColor, translateStatusToPt } from "@/utils/dashboardUtils";
import { formatDateTime } from "@/utils/formatDate";
import { formatCurrencyBRL } from "@/utils/formatNumber";
import { CalendarDays, ChevronDown, Truck } from "lucide-react";
import { useState } from "react";

export default function SalesWithoutBatch() {
    const [open, setOpen] = useState<boolean>(false)
    const [selectedAsin, setSelectedAsin] = useState<string>("");
    const { sales, sellerDataUser, sellerId, token, getSales } = useDashboardProduct()
    const [expanded, setExpanded] = useState<{ [key: number]: boolean }>({});

    const toggleExpand = (idx: number) => {
        setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
    };

    const [loading, setLoading] = useState(true);

    setTimeout(() => setLoading(false), 800);

    return loading ? (
        <SkeletonMySales />
    ) : (
        <div className="flex flex-col px-8 py-3 w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 w-full">
                <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold">Minhas vendas sem lote vinculados</h1>
                </div>
            </div>

            <div className="flex gap-2 flex-wrap items-center w-full">
                <NewBatch
                    open={open}
                    setOpen={setOpen}
                    token={token}
                    sellerId={sellerId}
                    setSelectedAsin={setSelectedAsin}
                    asin={selectedAsin}
                    getStockData={getSales}
                />


                <Card className="min-h-[calc(100vh-200px)] overflow-auto p-2 rounded-3xl border border-foreground/30 flex flex-col gap-4 w-full">
                    {sales.filter(
                        (order) =>
                            order.orderItems[0].sellerProduct.batches.length === 0
                    ).length === 0 ? (
                        <div className="flex-1 flex items-center justify-center w-full h-full flex-col">
                            <NoHaveProduct link="https://lottie.host/dcbfd67f-9346-48d6-ac52-58c9b3b30027/5HfVd4wpvI.lottie" />

                            <div className="w-80 flex flex-col items-center justify-center" >
                                <h1 className="font-bold text-center">
                                    Não foi encontrado nenhuma venda!
                                </h1>

                                <p className="text-xs text-center text-foreground">Todas as vendas estão vinculadas</p>
                            </div>
                        </div>
                    ) : (
                        sales
                            .filter(
                                (order) =>
                                    order.orderItems[0].sellerProduct.batches.length === 0
                            )
                            .map((order, idx) => {
                                const isCanceled = order.orderStatus === "Canceled";
                                const data = !isCanceled && order.default ? order.default : order;
                                const orderItem = data.orderItems[0];
                                const fbaFee = isCanceled ? 0 : orderItem.sellerProduct.details.fbaFee
                                    ? (orderItem.sellerProduct.details.fbaFee / 100) * orderItem.quantityOrdered
                                    : 0;

                                const installments = orderItem.sellerProduct.batches.length > 0 ? orderItem.sellerProduct.batches[0].haveInstallmentFee ? data.amount * 0.015 : 0 : 0

                                const cost = isCanceled ? 0 : orderItem.sellerProduct.batches.length > 0
                                    ? orderItem.sellerProduct.batches[0].cost * orderItem.quantityOrdered
                                    : 0;

                                const shippingPrice = (orderItem.shippingPrice + orderItem.shippingTax) - orderItem.shippingDiscount
                                const comission = isCanceled ? 0 : data.commission * orderItem.quantityOrdered
                                const tax = isCanceled ? 0 : (data.amount * (data.sellingPartner.buyerFee / 100) * orderItem.quantityOrdered);
                                const profit = isCanceled ? 0 : data.amount -
                                    (tax + installments + cost + comission + fbaFee + shippingPrice);
                                const profitMarketPlace = isCanceled ? 0 : data.amount - (comission + installments + tax + fbaFee + shippingPrice);
                                return (
                                    <Card
                                        key={idx}
                                        className="rounded-2xl border border-border dark:border-none bg-background"
                                    >
                                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-border px-2 py-2 sm:px-4 sm:py-1">
                                            <div className="flex flex-wrap gap-2">
                                                <span
                                                    className={`px-4 py-1 rounded-lg text-xs ${getStatusColor(
                                                        order.orderStatus
                                                    )}`}
                                                >
                                                    {translateStatusToPt(order.orderStatus)}
                                                </span>
                                                <span className="flex items-center gap-1 text-xs bg-background px-2 py-1 rounded-lg border border-border">
                                                    <Truck size={14} />{" "}
                                                    {getFulfillmentLabel(order.fulfillmentChannel)}
                                                </span>
                                                <span className="flex items-center gap-1 text-xs bg-background px-2 py-1">
                                                    <CalendarDays size={14} />{" "}
                                                    {formatDateTime(order.purchaseDate)}
                                                </span>
                                            </div>

                                            <div className="flex flex-col gap-2 sm:flex-row sm:gap-4 my-2">
                                                <div className="gap-2 flex items-center">
                                                    <img src="/images/Amazon.png" className="w-4 h-4 invert dark:invert-0" />
                                                    <p className="text-sm">{sellerDataUser?.name}</p>
                                                </div>
                                                {order.orderItems[0].sellerProduct.batches.length === 0 ? (
                                                    <Button
                                                        variant="outline"
                                                        className="gap-2 rounded-xl h-8 gradient-primary text-black hover:text-black hover:opacity-90"
                                                        onClick={() => {
                                                            setOpen(true);
                                                            setSelectedAsin(orderItem.asin);
                                                        }}
                                                    >
                                                        Vincular Produto
                                                    </Button>
                                                ) : null}
                                            </div>
                                        </div>
                                        <div className="p-3 pb-0 sm:p-6">
                                            <div className="flex flex-col gap-2">
                                                <div className="flex flex-col justify-center items-center gap-4 bg-card overflow-x-hidden rounded-2xl p-2 sm:flex-row sm:items-center sm:justify-center sm:gap-6 sm:p-4 border border-border dark:border-none">
                                                    <img
                                                        src={
                                                            data.orderItems[0].sellerProduct.details?.image || ""
                                                        }
                                                        alt="Produto"
                                                        className="h-20 w-20 object-cover rounded-md"
                                                    />
                                                    <div className="flex flex-col flex-1">
                                                        <span className="text-xs text-foreground mb-1 h-6 sm:h-8">ITEM</span>
                                                        <p className="font-bold truncate w-[300px] md:w-[300px]">{data.orderItems[0].productName}</p>
                                                    </div>
                                                    <div className="flex flex-col items-center justify-center w-full sm:w-20 gap-1 sm:gap-0">
                                                        <span className="text-xs text-foreground h-8">
                                                            QTD
                                                        </span>
                                                        <span className="font-bold text-lg">
                                                            {data.orderItems[0].quantityOrdered}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-col items-center justify-center w-32">
                                                        <span className="text-xs text-foreground h-8">
                                                            TOTAL
                                                        </span>
                                                        <span className="font-bold text-lg">
                                                            {formatCurrencyBRL(
                                                                data.amount * data.orderItems[0].quantityOrdered
                                                            )}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-col items-center justify-center w-32">
                                                        <span className="text-xs text-foreground h-8">
                                                            PREÇO UNIT.
                                                        </span>
                                                        <span className="font-bold text-lg">
                                                            {isCanceled ? formatCurrencyBRL(0) : formatCurrencyBRL(data.amount)}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-col items-center justify-center w-32">
                                                        <span className="text-xs text-foreground text-center h-8">
                                                            LÍQUIDO DO MARKETPLACE
                                                        </span>
                                                        <span className="font-bold text-lg">
                                                            {formatCurrencyBRL(profitMarketPlace)}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-col items-center justify-center w-32">
                                                        <span className="text-xs text-foreground h-8">
                                                            LUCRO
                                                        </span>
                                                        <span className="font-bold text-lg">
                                                            {formatCurrencyBRL(profit)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Botão ChevronDown centralizado */}
                                        <div className="flex justify-center items-center w-full mb-2 sm:mb-4">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className={`rounded-lg bg-transparent hover:bg-transparent transition-transform ${expanded[idx] ? "rotate-180" : ""
                                                    }`}
                                                onClick={() => toggleExpand(idx)}
                                                aria-label="Expandir detalhes"
                                            >
                                                <ChevronDown className="w-7 h-7" />
                                            </Button>
                                        </div>
                                        {/* Detalhes expandíveis */}
                                        {expanded[idx] &&
                                            (() => {
                                                return (
                                                    <div
                                                        className={`transition-all duration-300 ease-in-out overflow-hidden ${expanded[idx]
                                                            ? "max-h-[1000px] opacity-100"
                                                            : "max-h-0 opacity-0"
                                                            }`}
                                                    >
                                                        <div className="p-6 pt-0">
                                                            <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:flex-wrap sm:gap-8 sm:mb-8">
                                                                <div className="flex flex-col min-w-[180px]">
                                                                    <span className="text-xs text-muted-foreground">
                                                                        Total dos Itens
                                                                    </span>
                                                                    <span className="font-bold text-emerald-400">
                                                                        {isCanceled ? formatCurrencyBRL(0) : formatCurrencyBRL(data.amount * orderItem.quantityOrdered)}
                                                                    </span>
                                                                </div>
                                                                <div className="flex flex-col min-w-[120px]">
                                                                    <span className="text-xs text-muted-foreground">
                                                                        Comissão
                                                                    </span>
                                                                    <span className="font-bold text-red-400">
                                                                        {isCanceled
                                                                            ? formatCurrencyBRL(0)
                                                                            : formatCurrencyBRL(comission)}
                                                                    </span>
                                                                </div>
                                                                <div className="flex flex-col min-w-[120px]">
                                                                    <span className="text-xs text-muted-foreground">
                                                                        Taxa FBA
                                                                    </span>
                                                                    <span className="font-bold text-red-400">
                                                                        {formatCurrencyBRL(fbaFee)}
                                                                    </span>
                                                                </div>
                                                                <div className="flex flex-col min-w-[120px]">
                                                                    <span className="text-xs text-muted-foreground">
                                                                        Taxa Parcelamento
                                                                    </span>
                                                                    <span className="font-bold text-red-400">
                                                                        {formatCurrencyBRL(installments)}
                                                                    </span>
                                                                </div>
                                                                <div className="flex flex-col min-w-[120px]">
                                                                    <span className="text-xs text-muted-foreground">
                                                                        Impostos
                                                                    </span>
                                                                    <span className="font-bold text-red-400">
                                                                        {isCanceled ? formatCurrencyBRL(0) :
                                                                            formatCurrencyBRL(tax)}
                                                                    </span>
                                                                </div>
                                                                <div className="flex flex-col min-w-[120px]">
                                                                    <span className="text-xs text-muted-foreground">
                                                                        Custo de envio
                                                                    </span>
                                                                    <span className="font-bold text-red-400">
                                                                        {isCanceled ? formatCurrencyBRL(0) :
                                                                            formatCurrencyBRL(shippingPrice)}
                                                                    </span>
                                                                </div>
                                                                <div className="flex flex-col min-w-[120px]">
                                                                    <span className="text-xs text-muted-foreground">
                                                                        Custo de produto
                                                                    </span>
                                                                    <span className="font-bold text-red-400">
                                                                        {formatCurrencyBRL(cost)}
                                                                    </span>
                                                                </div>
                                                                <div className="flex flex-col min-w-[120px]">
                                                                    <span className="text-xs text-muted-foreground">
                                                                        Lucro do Pedido
                                                                    </span>
                                                                    <span className="font-bold text-emerald-400">
                                                                        {formatCurrencyBRL(profit)}{" "}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <div className="flex flex-col gap-2 text-xs text-muted-foreground mt-2 sm:flex-row sm:flex-wrap sm:gap-8">
                                                                <span>
                                                                    Data de criação:{" "}
                                                                    {formatDateTime(order.purchaseDate)}
                                                                </span>
                                                                <span>
                                                                    Data de Aprovação:{" "}
                                                                    {formatDateTime(order.lastUpdateDate)}
                                                                </span>
                                                                <span>ID do pedido: {order.id}</span>
                                                                <span>Asin: {order.orderItems[0].asin}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })()}
                                    </Card>
                                )
                            })
                    )}
                </Card>
            </div>
        </div>
    )
}