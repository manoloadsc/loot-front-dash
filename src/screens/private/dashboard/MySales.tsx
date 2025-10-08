import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  Truck,
  CalendarDays,
  Search,
  SlidersHorizontal,
  XCircle,
  Tag,
  SquarePen,
} from "lucide-react";
import { useEffect, useState } from "react";
import { formatCurrencyBRL } from "@/utils/formatNumber";
import { formatDateTime } from "@/utils/formatDate";
import { useDashboardProduct } from "@/contexts/DashboardContextProducts";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import NoHaveProduct from "@/components/noHaveProducts/noHaveProducts";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import NewBatch from "@/components/modalNewBatch/NewBatch";
import { toast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import {
  getFulfillmentLabel,
  getStatusColor,
  translateStatusToPt,
} from "@/utils/dashboardUtils";
import { DateRange } from "react-day-picker";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { Calendar } from "@/components/ui/calendar";
import { ptBR } from "date-fns/locale";
import SkeletonMySales from "@/components/skeletonDashboard/skeletonMySales";
import ModalEventualCost from "@/components/modalAddEventualCost/ModalEventualCost";
import ModalEditEventualCost from "@/components/ModalEditEventualCost/ModalEditEventualCost";

export interface AmazonOrder {
  id: string;
  amazonOrderId: string;
  purchaseDate: string;
  lastUpdateDate: string;
  orderStatus: string;
  fulfillmentChannel: "AFN" | "MFN";
  salesChannel: string;
  orderType: string;
  isPremiumOrder: boolean;
  isPrime: boolean;
  isBusinessOrder: boolean;
  isReplacementOrder: boolean;
  isSoldByAB: boolean;
  isISPU: boolean;
  isAccessPointOrder: boolean;
  hasRegulatedItems: boolean;
  numberOfItemsShipped: number;
  numberOfItemsUnshipped: number;
  paymentMethod: string;
  marketplaceId: string;
  shipServiceLevel: string;
  shipmentServiceLevelCategory: string;
  earliestShipDate: string;
  latestShipDate: string;
  earliestDeliveryDate: string | null;
  latestDeliveryDate: string | null;
  easyShipShipmentStatus: string | null;
  electronicInvoiceStatus: string | null;
  createdAt: string;
  buyerId: string;
  orderTotalId: string;
  shippingAddressId: string;
  sellingPartnerId: string;

  buyer: {
    id: string;
    email: string;
    name: string;
    county: string;
  };

  orderTotal: {
    id: string;
    amount: number;
    currency: string;
  };

  shippingAddress: {
    id: string;
    stateOrRegion: string;
    postalCode: string;
    city: string;
    countryCode: string;
    addressLine1: string;
    addressLine2: string;
    name: string;
  };

  orderItems: {
    id: string;
    asin: string;
    orderItemId: string;
    sellerSKU: string;
    title: string;
    quantityOrdered: number;
    quantityShipped: number;
    scheduledDeliveryStart: string | null;
    scheduledDeliveryEnd: string | null;
    priceDesignation: string;
    conditionId: string | null;
    conditionSubtypeId: string | null;
    conditionNote: string | null;
    orderId: string;
    pointsGrantedId: string | null;
    itemPriceId: string;
    shippingPriceId: string | null;
    codFeeId: string | null;
    codFeeDiscountId: string | null;
    buyerInfoId: string | null;
    buyerRequestedCancelId: string | null;
    amazonOrderItemPriceId: string | null;
    promotionIds: string[];
    serialNumbers: string[];

    itemPrice: {
      id: string;
      currencyCode: string;
      amount: number;
    };

    shippingPrice: any;
    codFee: any;
    codFeeDiscount: any;
    buyerRequestedCancel: any;
  }[];

  paymentMethodDetails: {
    id: string;
    orderId: string;
    method: string;
  }[];
}

export interface GetSellerOrdersParams {
  sellerId: string; // obrigatório
  take?: number;
  skip?: number;
  startDate?: string; // formato ISO (ex: "2025-06-26T00:00:00Z")
  endDate?: string;
  productAsin?: string;
  maxPrice?: number;
  minPrice?: number;
  status?: string;
}

const MySales = () => {
  const [expanded, setExpanded] = useState<{ [key: number]: boolean }>({});
  const [openFilters, setFilters] = useState(false);
  const [open, setOpen] = useState<boolean>(false);
  const [openModalEventualCost, setOpenModalEventualCost] = useState<boolean>(false);
  const [openModalEditCost, setOpenModalEditCost] = useState<boolean>(false);
  const [selectedAsin, setSelectedAsin] = useState<string>("");
  const [selectedOrderId, setSelectedOrderId] = useState<string>("");
  const [selectedRange, setSelectedRange] = useState("0");
  const [date, setDate] = useState<DateRange | undefined>(undefined);
  const navigate = useNavigate();

  const { sales, sellerDataUser, sellerId, token, getSales, setPeriod, logisticsFilter, setLogisticsFilter, statusFilter, setStatusFilter, filtersSearch, setFiltersSearch, totalPagesOrder, setSkip, skip, take } = useDashboardProduct();

  const pages = Array.from({ length: totalPagesOrder }, (_, i) => i + 1);

  useEffect(() => {
    const countWithoutBatches = sales.reduce((acc, order) => {
      const data =
        order.default && order.orderStatus !== "Canceled"
          ? order.default
          : order;
      const itemsSemLote = data.orderItems.filter(
        (item) => item.sellerProduct?.batches?.length === 0
      );
      return acc + itemsSemLote.length;
    }, 0);

    if (countWithoutBatches > 0) {
      toast({
        description: (
          <div
            onClick={() => {
              navigate("/dashboard/sales-without-batch");
            }}
            className="cursor-pointer hover:underline"
          >
            Você tem {countWithoutBatches} venda(s) sem vínculo de lote. Clique
            para ver.
          </div>
        ),
        variant: "destructive",
      });
    }
  }, [sales]);

  const toggleExpand = (idx: number) => {
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const currentPage = Math.floor(skip / take) + 1;

  const handlePageChange = (page: number) => {
    setSkip((page - 1) * take);
  };

  const handleDateRangeChange = (value: string) => {
    setSelectedRange(value);

    const now = new Date();
    let newStartDate: Date;

    switch (value) {
      case "1":
        newStartDate = new Date(now);
        break;
      case "7":
        newStartDate = new Date(now);
        newStartDate.setDate(now.getDate() - 7);
        break;
      case "30":
        newStartDate = new Date(now);
        newStartDate.setDate(now.getDate() - 30);
        break;
      case "90":
        newStartDate = new Date(now);
        newStartDate.setDate(now.getDate() - 90);
        break;
      case "0":
      default:
        newStartDate = new Date("2020-01-01");
        break;
    }

    setPeriod(newStartDate, now);
  };

  useEffect(() => {
    setSkip(0);
  }, [filtersSearch, logisticsFilter, statusFilter]);

  const [loading, setLoading] = useState(true);

  setTimeout(() => setLoading(false), 800);


  return loading ? (
    <SkeletonMySales />
  ) : (
    <div className="flex flex-col px-8 py-3 space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div className="flex items-center gap-2 w-full">
          <h1 className="text-2xl font-bold">Minhas Vendas</h1>
        </div>
        <div className="flex gap-2 w-full md:justify-end">
          <div
            className={`relative border border-border rounded-xl bg-card px-4 transition-all w-full md:w-auto`}
          >
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-foreground/50" />
            </div>
            <Input
              type="text"
              className="pl-6 text-foreground border-0 bg-transparent placeholder:text-foreground/50"
              name="name"
              placeholder="Nome, Asin, Sku"
              value={filtersSearch}
              onChange={(e) => setFiltersSearch(e.target.value)}
            />
          </div>
          <Button
            className={`flex gap-2 rounded-xl border border-border w-full sm:w-auto ${openFilters ? "bg-red-500" : "bg-card"
              }`}
            onClick={() => setFilters(!openFilters)}
          >
            {openFilters ? (
              <>
                <XCircle className="mr-2" />
                Fechar
              </>
            ) : (
              <>
                <SlidersHorizontal className="mr-2" />
                Filtrar
              </>
            )}
          </Button>
        </div>
      </div>

      <NewBatch
        open={open}
        setOpen={setOpen}
        token={token}
        sellerId={sellerId}
        setSelectedAsin={setSelectedAsin}
        asin={selectedAsin}
        getStockData={getSales}
      />

      <ModalEventualCost
        open={openModalEventualCost}
        setOpen={setOpenModalEventualCost}
        orderId={selectedOrderId}
        setSelectedOrderId={setSelectedOrderId}
      />

      <ModalEditEventualCost
        open={openModalEditCost}
        setOpen={setOpenModalEditCost}
        orderId={selectedOrderId}
        setSelectedOrderId={setSelectedOrderId}
      />

      {openFilters ? (
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex items-center gap-2 w-full md:w-auto">
            <p className="text-sm w-16 md:w-auto">Status: </p>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px] bg-card rounded-xl border border-border">
                <div className="flex items-center">
                  <Tag size={20} className="mr-2 shrink-0" />
                  <SelectValue placeholder="Status" className="text-start" />
                </div>
              </SelectTrigger>
              <SelectContent
                align="end"
                className="text-start rounded-xl border-border"
              >
                <SelectGroup>
                  <SelectItem className="hover:bg-foreground/5" value="all">
                    Todos
                  </SelectItem>
                  <SelectItem
                    className="hover:bg-foreground/5"
                    value="Canceled"
                  >
                    Cancelado
                  </SelectItem>
                  <SelectItem className="hover:bg-foreground/5" value="Shipped">
                    Enviado
                  </SelectItem>
                  <SelectItem className="hover:bg-foreground/5" value="Pending">
                    Pendente
                  </SelectItem>
                  <SelectItem
                    className="hover:bg-foreground/5"
                    value="Refunded"
                  >
                    Reembolsado
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <p className="text-sm w-16">Logística: </p>
            <Select value={logisticsFilter} onValueChange={setLogisticsFilter}>
              <SelectTrigger className="w-full md:w-[180px] bg-card rounded-xl border border-border">
                <div className="flex items-center">
                  <Truck size={20} className="mr-2 shrink-0" />
                  <SelectValue placeholder="Logística" className="text-start" />
                </div>
              </SelectTrigger>
              <SelectContent
                align="end"
                className="text-start rounded-xl border-border"
              >
                <SelectGroup>
                  <SelectItem className="hover:bg-foreground/5" value="all">
                    Todos
                  </SelectItem>
                  <SelectItem className="hover:bg-foreground/5" value="AFN">
                    FBA
                  </SelectItem>
                  <SelectItem className="hover:bg-foreground/5" value="MFN">
                    FBM
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Select value={selectedRange} onValueChange={handleDateRangeChange}>
              <SelectTrigger className="w-full md:w-[200px] bg-card rounded-xl border border-border">
                <div className="flex items-center">
                  <CalendarDays size={16} className="mr-2 shrink-0" />
                  <SelectValue placeholder="Periodo" className="text-start" />
                </div>
              </SelectTrigger>
              <SelectContent
                align="end"
                className="text-start rounded-xl border-border"
              >
                <SelectGroup>
                  <SelectItem className="hover:bg-foreground/5" value="1">
                    Hoje
                  </SelectItem>
                  <SelectItem className="hover:bg-foreground/5" value="7">
                    Últimos 7 dias
                  </SelectItem>
                  <SelectItem className="hover:bg-foreground/5" value="30">
                    Últimos 30 dias
                  </SelectItem>
                  <SelectItem className="hover:bg-foreground/5" value="90">
                    Últimos 90 dias
                  </SelectItem>
                  <SelectItem className="hover:bg-foreground/5" value="0">
                    Tempo todo
                  </SelectItem>
                </SelectGroup>
                <Separator className="my-2" />
                <Calendar
                  mode="range"
                  locale={ptBR}
                  selected={date}
                  onSelect={(selectedDate) => {
                    setDate(selectedDate); // Atualiza o estado

                    if (selectedDate?.from && selectedDate?.to) {
                      setPeriod(selectedDate.from, selectedDate.to); // Usa o novo valor
                    }
                  }}
                  className="rounded-md"
                />
              </SelectContent>
            </Select>
          </div>
        </div>
      ) : null}

      <div className="relative">
        <Card className="min-h-[calc(100vh-200px)] relative overflow-y-scroll thin-scrollbar max-h-[calc(100vh-200px)] rounded-t-2xl border border-border dark:border-none flex flex-col mb-10">
          <div className="flex flex-col p-2 md:p-4 gap-4 flex-1">
            {sales.length === 0 ? (
              <div className="flex-1 flex items-center justify-center w-full h-full flex-col">
                <NoHaveProduct link="https://lottie.host/dcbfd67f-9346-48d6-ac52-58c9b3b30027/5HfVd4wpvI.lottie" />

                <div className="w-80 flex flex-col items-center justify-center">
                  <h1 className="font-bold text-center">
                    Não foi encontrado nenhuma venda!
                  </h1>

                  <p className="text-xs text-center text-foreground">
                    Apenas as vendas realizadas após o vínculo da conta aparecerão
                    aqui.
                  </p>
                </div>
              </div>
            ) : (
              sales.map((order, idx) => {
                const isCanceled = order.orderStatus === "Canceled";
                const data = order.amount === 0 && order.default && !isCanceled ? order.default : order;
                const orderItem = data.orderItems[0];
                const fbaFee = isCanceled ? 0 : orderItem.sellerProduct?.details?.fbaFee
                  ? (orderItem.sellerProduct.details.fbaFee / 100) * orderItem.quantityOrdered
                  : 0;

                const installments = orderItem.sellerProduct.batches.length > 0 ? orderItem.sellerProduct.batches[0].haveInstallmentFee ? data.amount * 0.015 : 0 : 0

                const cost = isCanceled ? 0 : orderItem.sellerProduct.batches.length > 0
                  ? orderItem.sellerProduct.batches[0].cost * orderItem.quantityOrdered
                  : 0;

                const haveEventualCost = order.eventualCost ? true : false;

                const eventualCost = order.eventualCost ? order.eventualCost : 0

                const shippingPrice = (orderItem.shippingPrice + orderItem.shippingTax) - orderItem.shippingDiscount
                const comission = isCanceled ? 0 : data.commission * orderItem.quantityOrdered
                const tax = isCanceled ? 0 : (data.amount * (data.sellingPartner.buyerFee / 100) * orderItem.quantityOrdered);
                const profit = isCanceled ? 0 : data.amount -
                  (tax + eventualCost + installments + cost + comission + fbaFee + (isNaN(shippingPrice) ? 0 : shippingPrice));

                const profitMarketPlace = isCanceled ? 0 : data.amount - (comission + installments + tax + fbaFee + (isNaN(shippingPrice) ? 0 : shippingPrice));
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
                              <div className="flex w-full justify-between gap-2 items-center mb-4 text-xl">
                                <p>Analise detalhada do pedido</p>

                                <Button
                                  variant="outline"
                                  disabled={isCanceled || haveEventualCost}
                                  className="gap-2 rounded-xl h-8 gradient-primary text-black hover:text-black hover:opacity-90 px-6"
                                  onClick={() => {
                                    setOpenModalEventualCost(true);
                                    setSelectedOrderId(order.id);
                                  }}
                                >
                                  Adicionar custo eventual
                                </Button>
                              </div>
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
                                    Custo Eventual
                                  </span>
                                  <span className="font-bold text-red-400 flex gap-2 items-center">
                                    {isCanceled ? formatCurrencyBRL(0) :
                                      formatCurrencyBRL(eventualCost)}

                                    {haveEventualCost ? (
                                      <SquarePen className="h-4 w-4 text-foreground cursor-pointer" onClick={() => {
                                        setOpenModalEditCost(true);
                                        setSelectedOrderId(order.id);
                                      }} />
                                    ) : null}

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
                );
              })
            )}
          </div>
        </Card>
        <div className="flex bg-[#F2F2F3] dark:bg-[#121212] absolute bottom-0 w-full h-14 rounded-b-2xl">
          <Pagination className="p-4 cursor-pointer">
            <PaginationContent>
              {/* Anterior */}
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => {
                    if (currentPage > 1) {
                      handlePageChange(currentPage - 1);
                    }
                  }}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>

              {/* Todas as páginas */}
              {pages.map((p) => (
                <PaginationItem key={p}>
                  <PaginationLink
                    isActive={p === currentPage}
                    onClick={() => handlePageChange(p)}
                  >
                    {p}
                  </PaginationLink>
                </PaginationItem>
              ))}

              {/* Próximo */}
              <PaginationItem>
                <PaginationNext
                  onClick={() => {
                    if (currentPage < totalPagesOrder) {
                      handlePageChange(currentPage + 1);
                    }
                  }}
                  className={currentPage === totalPagesOrder ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
      {/* {paginatedData.length !== 0 && (
        <Pagination className="p-4 cursor-pointer">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
              />
            </PaginationItem>

            {currentPage > 2 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}

            {currentPage > 1 && (
              <PaginationItem>
                <PaginationLink onClick={() => handlePageChange(currentPage - 1)}>
                  {currentPage - 1}
                </PaginationLink>
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationLink isActive onClick={() => handlePageChange(currentPage)}>
                {currentPage}
              </PaginationLink>
            </PaginationItem>

            {currentPage < totalPages && (
              <PaginationItem>
                <PaginationLink onClick={() => handlePageChange(currentPage + 1)}>
                  {currentPage + 1}
                </PaginationLink>
              </PaginationItem>
            )}

            {currentPage < totalPages - 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationNext
                onClick={() =>
                  currentPage < totalPages && handlePageChange(currentPage + 1)
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )} */}
    </div>
  );
};

export default MySales;
