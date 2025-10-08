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
import { Ticket } from "lucide-react";
import useAmazonAds, { CampaignsQueryParams } from "@/hooks/useAmazonAds";
import { useDashboardFinancial } from "@/contexts/DashboardContext";
import TableAds from "@/components/tableAds/TableAds";
import { CampaignMetrics, DashboardAdsSummary } from "@/types/dashboardTypes";
import { formatCurrencyBRL } from "@/utils/formatNumber";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import ChartNotFound from "@/components/chartNotFound/ChartNotFound";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DateRange } from "react-day-picker";
import { ptBR } from "date-fns/locale";
import ModalLoadingAds from "@/components/modalLoadingAds/ModalLoadingAds";
import SkeletonAmazonAds from "@/components/skeletonDashboard/skeletonAmazonAds";

export default function AmazonAds() {
  const [startDate, setStartDate] = useState(new Date("2020-01-01"));
  const [endDate, setEndDate] = useState(new Date());
  const [date, setDate] = useState<DateRange | undefined>(undefined);
  const [selectedRange, setSelectedRange] = useState("0");
  const [visible, setVisible] = useState<boolean>(true);
  const [campaignMetrics, setCampaignMetrics] = useState<CampaignMetrics[]>([]);
  const [financialDataAds, setFinancialDataAds] =
    useState<DashboardAdsSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [openModalLoading, setOpenModalLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dateEnd, setDateEnd] = useState<Date>();
  const [totalItens, setTotalItens] = useState(0);
  const [page, setPage] = useState(1);
  const [syncAdsState, setSyncAds] = useState("");

  const take = 10;
  const skip = (page - 1) * take;

  const pageCount = Math.max(1, Math.ceil(totalItens / take));
  const hasPrev = page > 1;
  const hasNext = page < pageCount;

  const {
    token,
    sellerId,
    sellerDataUser,
    financialData,
    refetchFinancialSeller,
  } = useDashboardFinancial();
  const { syncAds, getCampaignsAds, financialCampaigns } = useAmazonAds();
  const { verifyAds, connectAds } = useAmazonAds();

  function goToPage(next: number) {
    const safe = Math.min(Math.max(1, next), pageCount);
    setPage(safe);
  }

  const connectAmazonAds = async () => {
    const res = await connectAds(token);
    console.log(res);
    if (res?.status === 200) {
      window.location.href = res.data.url;
    }
  };

  const setPeriod = (start: Date, end: Date) => {
    const endOfDay = new Date(end);
    endOfDay.setHours(23, 59, 59, 999);

    setStartDate(start);
    setEndDate(endOfDay);
    setPage(1);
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

    newStartDate.setHours(0, 0, 0, 0);

    setPeriod(newStartDate, now);
  };

  const getCampaignsData = async () => {
    const filter: CampaignsQueryParams = {
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      take,
      skip,
    };

    try {
      const response = await getCampaignsAds(token, sellerId, filter);
      if (response?.status === 200) {
        setCampaignMetrics(response.data.campaigns);
        setTotalItens(response.data.total);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getFinance = async () => {
    try {
      const response = await financialCampaigns(
        token,
        sellerId,
        startDate.toISOString(),
        endDate.toISOString()
      );
      if (response?.status === 200) {
        setFinancialDataAds(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const syncDataAds = async () => {
    try {
      const response = await syncAds(token, sellerId);
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const code = searchParams.get("code");

    if (code && token && sellerId) {
      setLoading(true);

      const verify = async () => {
        try {
          await verifyAds(token, sellerId, code);
        } catch (error) {
          console.error(error);
        }
      };

      verify();
      syncDataAds();

      const url = new URL(window.location.href);
      url.searchParams.delete("code");
      url.searchParams.delete("scope");
      window.history.replaceState({}, "", url.pathname);
    }

    setLoading(false);
  }, [token, sellerId]);

  useEffect(() => {
    if (!sellerDataUser?.syncAds) return;

    if (sellerDataUser) {
      setSyncAds(sellerDataUser.syncAds);
      const start = new Date(sellerDataUser.syncAds);
      const end = new Date(sellerDataUser.syncAds);
      end.setMinutes(end.getMinutes() + 45);
      setDateEnd(end);

      if (dateEnd) {
        if (new Date() > dateEnd) {
          return;
        }

        const calc = () => {
          const now = Date.now();
          const total = end.getTime() - start.getTime();
          const pct = Math.round(
            Math.min(100, Math.max(0, ((now - start.getTime()) / total) * 100))
          );
          setProgress(pct);
          if (now >= end.getTime()) clearInterval(timer);
        };

        calc();
        const timer = setInterval(calc, 1000);

        return () => clearInterval(timer);
      }
    }
  }, [sellerDataUser, syncAdsState]);

  useEffect(() => {
    if (sellerId) {
      getCampaignsData();
      getFinance();
      refetchFinancialSeller();
    }
  }, [token, sellerId, endDate, startDate, page]);

  const [loadingSkeleton, setLoadingSkeleton] = useState(true);

  setTimeout(() => setLoadingSkeleton(false), 800);

  return loadingSkeleton ? (
    <SkeletonAmazonAds />
  ) : (
    <div className="flex flex-col p-4 overflow-y-auto min-h-0">
      <Dialog open={loading}>
        <DialogContent className="w-full max-w-xs sm:max-w-md md:max-w-2xl min-h-[40%] border border-border">
          <DialogHeader className="text-center flex flex-col items-center">
            <DialogTitle>Conectando seu Amazon Ads</DialogTitle>
            <DialogDescription>
              Aguarde enquanto buscamos os dados das suas campanhas.
            </DialogDescription>
          </DialogHeader>
          <div className="w-full flex justify-center items-center -mt-24">
            <div className="relative h-16 w-16 flex items-center justify-center text-[#FFB800]">
              <div className="absolute inset-0 rounded-full border-2 border-t-[#FFB800] border-l-transparent border-b-transparent border-r-transparent animate-spin"></div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ModalLoadingAds
        open={openModalLoading}
        progress={progress}
        setOpen={setOpenModalLoading}
      />

      {/* div 1 - Titulo e filtros */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <h1 className="text-2xl font-bold">Amazon Ads</h1>
        <div className="flex gap-2">
          <Button
            className="bg-card rounded-xl border border-border aspect-square p-2"
            onClick={() => setVisible(!visible)}
          >
            {visible ? <Eye size={20} /> : <EyeOff size={20} />}
          </Button>

          {dateEnd && new Date() < dateEnd && progress < 100 && (
            <Button
              onClick={() => setOpenModalLoading(true)}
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
          )}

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

      {/* div 2 - Gráficos e dados */}
      <div className="flex gap-4 mt-3">
        <div className="w-full grid md:grid-cols-4 md:gap-2 grid-cols-1 gap-4">
          <Card className="bg-card border-foreground/30 rounded-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Ticket
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground/70">Custo</span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold">
                  {visible
                    ? formatCurrencyBRL(financialDataAds?.data.cost)
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">Custo</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-foreground/30 rounded-xl ">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Ticket
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground/70">Custo Brands</span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold">
                  {visible
                    ? formatCurrencyBRL(financialDataAds?.data.brandsCost)
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">
                  Custos de brands
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-foreground/30 rounded-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Ticket
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground/70">
                  Faturamento Ads
                </span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold">
                  {visible
                    ? formatCurrencyBRL(financialDataAds?.data.adsRevenue)
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">
                  Valor Faturado
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-foreground/30 rounded-x bg-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Ticket
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground/70">
                  Faturamento Total
                </span>
              </div>
              <div className="mt-2">
                <span className={`text-2xl font-bold`}>
                  {visible
                    ? formatCurrencyBRL(financialDataAds?.data.totalRevenue)
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">
                  Total Faturado
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-foreground/30 rounded-x">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Ticket
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground/70">
                  Total Vendido Ads
                </span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold">
                  {visible ? financialDataAds?.data.totalAdsSales : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">
                  Total de Vendas com Ads
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-foreground/30 rounded-x">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Ticket
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground/70">Acos</span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold">
                  {visible ? `${financialData?.dashboard.acos}%` : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">
                  Porcentagem de retorno
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-foreground/30 rounded-x">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Ticket
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground/70">Tacos</span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold">
                  {visible ? `${financialData?.dashboard.tacos}%` : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">
                  Porcentagem de retorno
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-foreground/30 border border-[#FFB800] rounded-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Ticket
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground/70">
                  Lucro Líquido
                </span>
              </div>
              <div className="mt-2">
                <span
                  className={`text-2xl font-bold ${
                    financialDataAds && financialDataAds.data.netProfit >= 0
                      ? "text-[#FFB800]"
                      : "text-red-500"
                  }`}
                >
                  {visible
                    ? formatCurrencyBRL(financialDataAds?.data.netProfit)
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">
                  Total Faturado
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex gap-4 mt-2">
        <div className="w-full grid grid-cols-1">
          <Card className="bg-card rounded-b-none rounded-t-2xl h-full p-0">
            {sellerDataUser?.syncAds ? (
              <CardContent className="p-0">
                {campaignMetrics.length > 0 ? (
                  <TableAds data={campaignMetrics} />
                ) : (
                  <div className="flex flex-1 justify-center min-h-[calc(100vh-450px)] items-center flex-col">
                    <ChartNotFound link="https://lottie.host/c8f8cba9-660b-4f0b-912a-e4e2ff6a081c/Bg1hkQkepC.lottie" />
                    <p className="text-foreground/70 text-xs font-semibold -mt-10">
                      {" "}
                      Não há dados do histórico de vendas no momento
                    </p>
                  </div>
                )}
              </CardContent>
            ) : (
              <CardContent className="flex min-h-[calc(100vh-450px)] justify-center items-center">
                <Button onClick={() => connectAmazonAds()} className="bg-foreground text-background font-semibold rounded-xl px-6 py-2 transition-all w-full max-w-xs flex flex-row items-center justify-center gap-2">
                  Conectar Amazon Ads
                  <img
                    src="/images/amazon-brand.png"
                    alt="Arrow"
                    className="w-6 h-6 object-contain"
                  />
                </Button>
              </CardContent>
            )}
          </Card>

          <div className="flex bg-[#F2F2F3] dark:bg-[#121212] stick bottom-0 w-full h-14 rounded-b-2xl">
            {sellerDataUser?.syncAds && (
              <Pagination className="p-4">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={(e) => {
                        e.preventDefault();
                        if (hasPrev) goToPage(page - 1);
                      }}
                      className={
                        !hasPrev ? "pointer-events-none opacity-50" : ""
                      }
                    />
                  </PaginationItem>

                  {Array.from({ length: pageCount }, (_, i) => i + 1).map(
                    (p) => (
                      <PaginationItem key={p}>
                        <PaginationLink
                          className="cursor-pointer"
                          isActive={p === page}
                          onClick={(e) => {
                            e.preventDefault();
                            goToPage(p);
                          }}
                        >
                          {p}
                        </PaginationLink>
                      </PaginationItem>
                    )
                  )}

                  <PaginationItem>
                    <PaginationNext
                      onClick={(e) => {
                        e.preventDefault();
                        if (hasNext) goToPage(page + 1);
                      }}
                      className={
                        !hasNext ? "pointer-events-none opacity-50" : ""
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
