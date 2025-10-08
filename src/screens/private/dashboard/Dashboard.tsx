import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, CalendarDays, EyeOff } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import {
  Receipt,
  DollarSign,
  PiggyBank,
  ShoppingCart,
  Ticket,
  CircleDollarSign,
  Percent,
  TrendingUp,
  BadgeDollarSign,
} from "lucide-react";
import { DonnetsChart } from "@/components/donnetsChart";
import { AreaChartComponent } from "@/components/AreaChart";
import { formatCurrencyBRL } from "@/utils/formatNumber";
import { useDashboardFinancial } from "@/contexts/DashboardContext";
import StepperDashModal from "@/components/stepperDash/StepperDashModal";
import { DateRange } from "react-day-picker";
import { ptBR } from "date-fns/locale";
import ChartNotFound from "@/components/chartNotFound/ChartNotFound";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import SkeletonDashboard from "@/components/skeletonDashboard/skeletonDashboard";
import StepperDashModalLoading from "@/components/stepperDashLoading/StepperDashModalLoading";

export interface Values {
  name?: string;
  document?: string;
  buyerFee?: number;
  sellerFee?: number | string;
  fillingCost?: boolean;
  searchRetroactiveOrders?: boolean;
}

export default function Dashboard() {
  const {
    financialData,
    sellerDataUser,
    sellerId,
    token,
    setPeriod,
    progress,
    isLoading,
    getStock,
    chart,
    refetchFinancialSeller,
    orderFetchingData,
    getChartData,
    isConnected,
    endDate,
    startDate
  } = useDashboardFinancial();
  const [selectedRange, setSelectedRange] = useState("0");
  const [date, setDate] = useState<DateRange | undefined>(undefined);
  const [visible, setVisible] = useState<boolean>(true);
  const [selectedMetric, setSelectedMetric] = useState("totalAmount");
  const [open, setOpen] = useState<boolean>(false);
  const [openLoading, setOpenLoading] = useState<boolean>(false);
  const [searchRetroactiveOrders, setSearchRetroactiveOrders] = useState<boolean>(false);

  useEffect(() => {
    if (isConnected) {
      refetchFinancialSeller()
      getChartData()
    }
  }, [isConnected, startDate, endDate])

  useEffect(() => {
    if (isLoading) return;

    if (sellerDataUser) {
      setSearchRetroactiveOrders(sellerDataUser?.searchRetroactiveOrders)
    }
    if (!sellerDataUser?.name) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [sellerDataUser, isLoading]);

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

    newStartDate.setHours(0, 0, 0, 0);

    setPeriod(newStartDate, now);
  };

  const [loading, setLoading] = useState(true);

  setTimeout(() => setLoading(false), 800);

  return loading ? (
    <SkeletonDashboard />
  ) : (
    <>
      <div className="flex flex-col flex-1 w-full py-2 px-4 md:px-8 md:py-3">
        <StepperDashModal
          open={open}
          setOpen={setOpen}
          sellerId={sellerId}
          token={token}
          progress={progress}
        />

        <StepperDashModalLoading
          open={openLoading}
          setOpen={setOpenLoading}
          sellerId={sellerId}
          token={token}
          progress={progress}
        />

        {/* div 1 - Titulo e filtros */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-sm text-foreground/70">
              Controle sua operação de forma inteligente e simples
            </p>
          </div>
          <div className="flex gap-2">
            {!sellerDataUser?.fillingCost && searchRetroactiveOrders &&
              (!orderFetchingData && sellerDataUser?.hasBeforeOrders ? (
                <Button
                  onClick={() => setOpenLoading(true)}
                  className="flex items-center gap-2 justify-center rounded-full bg-gradient-to-r from-[#FFB800] to-[#EECD1E] text-card"
                >
                  <img src="/images/amazon-loading.png" className="w-4 h-4" />
                  <p className="text-sm font-bold p-0 text-card">
                    Carregando dados
                  </p>
                  <div className="relative h-7 w-7 flex items-center justify-center text-[10px] text-card">
                    <p className="z-10">{progress}%</p>
                    <div className="absolute inset-0 rounded-full border-2 border-t-black border-l-transparent border-b-transparent border-r-transparent animate-spin"></div>
                  </div>
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    setOpenLoading(true);
                    refetchFinancialSeller()
                    getStock();
                  }}
                  className="flex items-center gap-2 justify-center rounded-full bg-gradient-to-r from-[#FFB800] to-[#EECD1E] text-white"
                >
                  <img src="/images/amazon-loading.png" className="w-4 h-4" />
                  <p className="text-sm font-bold text-card">
                    Dados carregados
                  </p>
                </Button>
              ))}

            <Button
              className="bg-card rounded-xl border border-border aspect-square p-2"
              onClick={() => setVisible(!visible)}
            >
              {visible ? <Eye size={20} /> : <EyeOff size={20} />}
            </Button>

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

            {/* <Select defaultValue="1">
              <SelectTrigger className="w-[180px] bg-background rounded-full border border-foreground/30">
                <div className="flex items-center w-full">
                  <Store size={20} className="mr-2 shrink-0" />
                  <div className="whitespace-nowrap overflow-hidden text-ellipsis w-[100px]">
                    <SelectValue
                      placeholder="Todas as contas"
                      className="text-start truncate text-ellipsis"
                    />
                  </div>
                </div>
              </SelectTrigger>
              <SelectContent
                align="end"
                className="text-start border-foreground/30 rounded-xl"
              >
                <SelectGroup>
                  <SelectItem className="hover:bg-foreground/5" value="1">
                    Emanuel Vendedor
                  </SelectItem>
                  <SelectItem className="hover:bg-foreground/5" value="2">
                    Emanuel Gostoso
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select> */}
          </div>
        </div>

        {/* div 2 - Métricas principais */}
        <div className="flex flex-col gap-4 mt-6 w-full md:flex-row">
          <Card className="bg-card dark:border-none border border-border rounded-xl w-full">
            <CardContent className="p-4">
              <div className="flex gap-2">
                <div className="flex items-center gap-1">
                  <Receipt size={25} className="text-background gradient-primary p-1 rounded-md" />
                  <span className="text-foreground font-bold">
                    Histórico de Vendas
                  </span>
                </div>

                {chart && (
                  <>
                    {chart.dailySales.length === 0 ? (
                      null
                    ) : (
                      <Select
                        value={selectedMetric}
                        onValueChange={setSelectedMetric}
                      >
                        <SelectTrigger
                          className="bg-white/30 dark:bg-black/30 hidden w-[160px] sm:ml-auto sm:flex border border-border rounded-xl"
                          aria-label="Select a value"
                        >
                          <SelectValue placeholder="totalAmount" />
                        </SelectTrigger>
                        <SelectContent className="bg-white/30 dark:bg-black/30 rounded-xl border border-border">
                          <SelectItem
                            value="salesCount"
                            className="rounded-lg hover:bg-foreground/5"
                          >
                            Total de vendas
                          </SelectItem>
                          <SelectItem
                            value="totalAmount"
                            className="rounded-lg hover:bg-foreground/5"
                          >
                            Faturamento
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )
                    }
                  </>
                )}

              </div>
              {chart && (
                <div className="mt-2">
                  {chart.dailySales.length === 0 ? (
                    <div className="flex items-center justify-center flex-col">
                      <ChartNotFound link="https://lottie.host/c8f8cba9-660b-4f0b-912a-e4e2ff6a081c/Bg1hkQkepC.lottie" />
                      <p className="text-foreground/70 text-xs font-semibold"> Não há dados do histórico de vendas no momento</p>
                    </div>
                  ) : (
                    <AreaChartComponent
                      data={chart.dailySales}
                      unit={selectedMetric}
                    />
                  )}
                </div>
              )}
            </CardContent>
          </Card>
          <div className="w-full h-full">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Card className="bg-card dark:border-none border border-border rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Receipt size={20} className="text-background gradient-primary p-1 rounded-md" />
                    <span className="text-foreground font-bold">
                      Faturamento
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-2xl font-bold">
                      {visible
                        ? formatCurrencyBRL(financialData?.dashboard.revenue)
                        : "***"}
                    </span>
                    <p className="text-xs text-foreground/70 mt-1">
                      Faturamento
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border border-[#FFB800] rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <DollarSign size={20} className="text-background gradient-primary p-1 rounded-md" />
                    <span className="text-foreground font-bold">
                      Lucro Líquido
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className={`text-2xl font-bold ${financialData ? financialData?.dashboard?.netProfit < 0 ? "text-red-500" : "text-[#FFB800]" : ""}`}>
                      {visible
                        ? formatCurrencyBRL(financialData ? financialData?.dashboard?.netProfit - (financialData?.dashboard?.revenue && sellerDataUser?.buyerFee ? financialData.dashboard.revenue * (sellerDataUser?.buyerFee / 100) : 0) : 0)
                        : "***"}
                    </span>
                    <p className="text-xs text-foreground/70 mt-1">
                      Faturamento líquido
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card dark:border-none border border-border rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <PiggyBank size={20} className="text-background gradient-primary p-1 rounded-md" />
                    <span className="text-foreground font-bold">
                      Líquido do MarketPlace
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-2xl font-bold">
                      {visible
                        ? formatCurrencyBRL(
                          financialData?.dashboard.marketplaceNet
                        )
                        : "***"}
                    </span>
                    <p className="text-xs text-foreground/70 mt-1">
                      Lucro bruto
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card dark:border-none border border-border rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <ShoppingCart size={20} className="text-background gradient-primary p-1 rounded-md" />
                    <span className="text-foreground font-bold">Vendas</span>
                  </div>
                  <div className="mt-2">
                    <span className="text-2xl font-bold">
                      {visible
                        ? financialData?.dashboard.salesCount ?? 0
                        : "***"}
                    </span>
                    <p className="text-xs text-foreground/70 mt-1">
                      Número de vendas
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* div 3 - Segundos dados */}
        <div className="grid grid-cols-1 gap-4 mt-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Card className="bg-card dark:border-none border border-border rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Ticket size={20} className="text-background gradient-primary p-1 rounded-md" />
                  <span className="text-foreground font-bold">
                    Ticket Médio
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-2xl font-bold">
                    {visible
                      ? formatCurrencyBRL(
                        financialData?.dashboard.averageTicket
                      )
                      : "***"}
                  </span>
                  <p className="text-xs text-foreground/70 mt-1">
                    Preço médio dos produtos
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card dark:border-none border border-border rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp size={20} className="text-background gradient-primary p-1 rounded-md" />
                  <span className="text-foreground font-bold">ROI</span>
                </div>
                <div className="mt-2">
                  <span className="text-2xl font-bold">
                    {" "}
                    {visible
                      ? `${financialData?.dashboard.roi.toFixed(0)}%`
                      : "***"}
                  </span>
                  <p className="text-xs text-foreground/70 mt-1">
                    Porcentagem de ROI
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div>
            <Card className="bg-card dark:border-none border border-border rounded-xl h-full flex flex-col">
              <CardContent className="p-4 flex-1">
                <div className="flex items-center gap-2">
                  <CircleDollarSign size={20} className="text-background gradient-primary p-1 rounded-md" />
                  <span className="text-foreground font-bold">Total de Gastos</span>
                </div>

                {(() => {
                  const dashboard = financialData?.dashboard;
                  const allZeroOrNull =
                    (dashboard?.adsCosts ?? 0) === 0 &&
                    (dashboard?.additionalCosts ?? 0) === 0 &&
                    (dashboard?.productCosts ?? 0) === 0 &&
                    (dashboard?.commission ?? 0) === 0 &&
                    (dashboard?.storageFee ?? 0) === 0 &&
                    (dashboard?.shipping ?? 0) === 0 &&
                    (dashboard?.orderInstallmentsValue ?? 0) * 0.015 === 0 &&
                    (dashboard?.ordersByLogistic?.length ?? 0) === 0;

                  if (allZeroOrNull) {
                    return (
                      <div className="flex-1 h-full flex flex-col items-center justify-center">
                        <DotLottieReact
                          className='w-[90%] -mt-10'
                          src="https://lottie.host/e26b0e6c-fe71-4f81-bb1c-4b1f5beef903/ePf8if6uHx.lottie"
                          autoplay
                        />
                        <p className="text-xs font-semibold -mt-2 text-foreground/70">Não há dados de gastos no momento</p>
                      </div>
                    );
                  }

                  return (
                    <DonnetsChart
                      adCost={dashboard?.adsCosts ?? 0}
                      additionalCost={dashboard?.additionalCosts ?? 0}
                      productCosts={dashboard?.productCosts ?? 0}
                      commission={dashboard?.commission ?? 0}
                      storageFee={dashboard?.storageFee ?? 0}
                      shipping={dashboard?.shipping ?? 0}
                      installment={
                        dashboard?.orderInstallmentsValue
                          ? dashboard.orderInstallmentsValue * 0.015
                          : 0
                      }
                      taxLogistic={dashboard?.ordersByLogistic ?? []}
                      tax={financialData?.dashboard.revenue && sellerDataUser?.buyerFee ? financialData.dashboard.revenue * (sellerDataUser?.buyerFee / 100) : 0}
                    />
                  );
                })()}
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-4">
            <Card className="bg-card dark:border-none border border-border rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Percent size={20} className="text-background gradient-primary p-1 rounded-md" />
                  <span className="text-foreground font-bold">Margem</span>
                </div>
                <div className="mt-2">
                  <span className="text-2xl font-bold">
                    {" "}
                    {visible
                      ? `${(financialData?.dashboard.margin ?? 0).toFixed(0)}%`
                      : "***"}
                  </span>
                  <p className="text-xs text-foreground/70 mt-1">
                    Margem de lucro
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card dark:border-none border border-border rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <BadgeDollarSign size={20} className="text-background gradient-primary p-1 rounded-md" />
                  <span className="text-foreground font-bold">
                    Margem Pós Ads
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-2xl font-bold">
                    {visible
                      ? `${(
                        financialData?.dashboard.postAdsMargin ?? 0
                      ).toFixed(0)}%`
                      : "***"}
                  </span>
                  <p className="text-xs text-foreground/70 mt-1">
                    Margem Pós Anúncio
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
