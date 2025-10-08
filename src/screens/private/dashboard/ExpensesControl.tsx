import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  CalendarDays,
  Eye,
  EyeOff,
  ShoppingCart,
  Box,
  Megaphone,
  Coins,
  Truck,
  ArrowDownRight,
  Landmark,
} from "lucide-react";
import { ptBR } from "date-fns/locale";
import { useEffect, useState } from "react";
import { formatCurrencyBRL } from "@/utils/formatNumber";
import { useDashboardFinancial } from "@/contexts/DashboardContext";
import { DateRange } from "react-day-picker";
import { TaxAmazonChart } from "@/components/taxAmazonChart";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import SkeletonExpensesControl from "@/components/skeletonDashboard/skeletonExpensesControl";

export default function ExpenseControlDashboard() {
  const [date, setDate] = useState<DateRange | undefined>(undefined);
  const [visible, setVisible] = useState<boolean>(true);
  const { financialData, setPeriod, sellerDataUser, isConnected, refetchFinancialSeller, endDate, startDate } = useDashboardFinancial();
  const [selectedRange, setSelectedRange] = useState("0");

  useEffect(() => {
    if (isConnected) {
      refetchFinancialSeller()
    }
  }, [isConnected, startDate, endDate])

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

  const {
    adsCosts = 0,
    additionalCosts = 0,
    commission = 0,
    shipping = 0,
    taxes = 0,
    productCosts = 0,
    storageFee = 0,
    orderInstallmentsValue = 0,
    ordersByLogistic = [],
  } = financialData?.dashboard || {};

  const installmentFee = orderInstallmentsValue * 0.015;

  const logisticCosts = ordersByLogistic.reduce(
    (sum, item) => sum + (item.logisticCost || 0),
    0
  );

  const tax = financialData?.dashboard.revenue && sellerDataUser?.buyerFee ? financialData.dashboard.revenue * (sellerDataUser?.buyerFee / 100) : 0

  const totalCosts =
    adsCosts +
    additionalCosts +
    commission +
    shipping +
    taxes +
    productCosts +
    storageFee +
    installmentFee +
    logisticCosts +
    tax;

  const [loading, setLoading] = useState(true);

  setTimeout(() => setLoading(false), 800);

  return loading ? (
    <SkeletonExpensesControl />
  ) : (
    <>
      <div className="flex flex-col px-2 sm:px-4 md:px-8 py-2 sm:py-3 space-y-4 w-full">
        {/* div 1 - Titulo e filtros */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold">Controle de Despesas</h1>
            <p className="text-sm text-foreground/70">
              Veja todos os custos da sua operação e entenda tudo.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-2 mt-2 sm:mt-0">
            <div className="flex gap-2">
              <Button
                className="bg-card rounded-xl border border-border aspect-square p-2"
                onClick={() => setVisible(!visible)}
              >
                {visible ? <Eye size={20} /> : <EyeOff size={20} />}
              </Button>

              <Select
                value={selectedRange}
                onValueChange={handleDateRangeChange}
              >
                <SelectTrigger className="w-full md:w-[180px] h-contain bg-card rounded-xl border border-border">
                  <div className="flex items-center">
                    <CalendarDays size={20} className="mr-2 shrink-0" />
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

            {/* <Button className="bg-red-500 text-white rounded-xl flex gap-2 items-center">
              <FileText size={20} />
              Baixar PDF
            </Button> */}
          </div>
        </div>

        {/* div 2 - Gráficos e dados */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
          {/* Coluna 1 */}
          <Card className="bg-card border border-border dark:border-none rounded-xl h-[200px] w-full">
            <CardContent className="p-4 flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <ShoppingCart
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-foreground font-bold">Custos Eventuais</span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-foreground">
                  {visible
                    ? formatCurrencyBRL(financialData?.dashboard.additionalCost ?? 0)
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">Outros custos</p>
              </div>
            </CardContent>
          </Card>
          {/* Coluna 2 */}
          <Card className="bg-card border border-border dark:border-none rounded-xl h-[200px] w-full">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Coins
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground font-bold">
                  Custos Adicionais
                </span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-foreground">
                  {visible
                    ? formatCurrencyBRL(
                      financialData?.dashboard.additionalCosts ?? 0
                    )
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">Custo de Preparação</p>
              </div>
            </CardContent>
          </Card>
          {/* Coluna 3 e 4 (card grande central) */}
          <Card className="bg-card border border-border dark:border-none rounded-xl h-[415x'px] w-full col-span-2 row-span-2">
            <CardContent className="p-4 flex flex-col h-full">
              <div className="flex items-center gap-2">
                <img
                  src="/images/Amazon.png"
                  className="text-background gradient-primary p-1 rounded-md w-5 h-5"
                />
                <span className="text-sm text-foreground font-bold">
                  Taxas da Amazon
                </span>
              </div>
              <div className="mt-2 flex justify-center items-center flex-1">
                {totalCosts === 0 ? (
                  <div className="flex-1 h-full flex flex-col items-center justify-center">
                    <DotLottieReact
                      className="w-[90%] -mt-14"
                      src="https://lottie.host/c8f8cba9-660b-4f0b-912a-e4e2ff6a081c/Bg1hkQkepC.lottie"
                      loop
                      autoplay
                    />
                    <p className="text-xs font-semibold -mt-4 text-foreground/70">
                      Não há dados de taxas da Amazon no momento
                    </p>
                  </div>
                ) : (
                  <TaxAmazonChart
                    commission={financialData?.dashboard.commission ?? 0}
                    storageFee={financialData?.dashboard.storageFee ?? 0}
                    installment={
                      financialData?.dashboard.orderInstallmentsValue
                        ? financialData?.dashboard.orderInstallmentsValue *
                        0.015
                        : 0
                    }
                    taxLogistic={
                      financialData?.dashboard.ordersByLogistic ?? []
                    }
                  />
                )}
              </div>
            </CardContent>
          </Card>
          {/* Linha 2 - coluna 1 e 2 */}
          <Card className="bg-card border border-border dark:border-none rounded-xl h-[200px] w-full">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Landmark
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground font-bold">
                  Impostos
                </span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-foreground">
                  {visible
                    ? formatCurrencyBRL(financialData?.dashboard.revenue && sellerDataUser?.buyerFee ? financialData.dashboard.revenue * (sellerDataUser?.buyerFee / 100) : 0)
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">Valor total dos impostos</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border border-border dark:border-none rounded-xl h-[200px] w-full">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Megaphone
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground font-bold">
                  Custo com anúncios
                </span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-foreground">
                  {visible
                    ? formatCurrencyBRL(
                      financialData?.dashboard.adsCosts ?? 0
                    )
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">Gasto total em Ads</p>
              </div>
            </CardContent>
          </Card>
          {/* Linha 3 - coluna 1, 2, 3, 4 */}
          <Card className="bg-card border border-border dark:border-none rounded-xl h-[150px] w-full">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Box
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground font-bold">
                  Custo com produtos
                </span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-foreground">
                  {visible
                    ? formatCurrencyBRL(
                      financialData?.dashboard.productCosts ?? 0
                    )
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">Custo de compra de produtos</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border border-border dark:border-none rounded-xl h-[150px] w-full">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Truck
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground font-bold">Frete</span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-foreground">
                  {visible
                    ? formatCurrencyBRL(financialData?.dashboard.shipping ?? 0)
                    : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">Custo de envio</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border border-border dark:border-none rounded-xl h-[150px] w-full col-span-2">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <ArrowDownRight
                  size={20}
                  className="text-background gradient-primary p-1 rounded-md"
                />
                <span className="text-sm text-foreground font-bold">
                  Custo total
                </span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-foreground">
                  {visible ? formatCurrencyBRL(totalCosts) : "***"}
                </span>
                <p className="text-xs text-foreground/70 mt-1">Custos total da operação</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
