import { createContext, useContext, useState, useEffect, ReactNode, useRef } from "react"
import useDashboardHook, { StockProductsQueryParams } from "@/hooks/useDashboardHook"
import { useNavigate } from "react-router-dom";
import useAmazonAuth from "@/hooks/useAmazonAuth"
import { Product } from "@/types/dashboardTypes"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

type DashboardContextType = {
    financialData: DashboardResponse | undefined
    sellerDataUser: SellerData | undefined
    isLoading: boolean;
    isConnected: boolean;
    isLoadingStock: boolean;
    refetchDataSeller: () => void
    refetchFinancialSeller: () => void
    setPeriod: (start: Date, end: Date) => void;
    token: string;
    sellerId: string;
    startDate: Date;
    progress: number
    endDate: Date;
    products: Product[]
    getStock: () => void
    getChartData: () => void
    chart: ChartData | undefined
    setOrderFetchingData: (data: orderFetchingData | null) => void
    orderFetchingData: orderFetchingData | null
}

export type SellerData = {
    id: string;
    name: string;
    document: string;
    totalFee: number;
    buyerFee: number;
    sellerFee: number;
    fillingCost: boolean;
    searchRetroactiveOrders: boolean;
    createdAt: string;
    hasBeforeOrders: boolean;
    syncAds: string;
}

export interface Period {
    startDate: string;
    endDate: string;
}

export interface Dashboard {
    revenue: number;
    marketplaceNet: number;
    grossProfit: number;
    netProfit: number;
    averageTicket: number;
    roi: number;
    margin: number;
    postAdsMargin: number;
    salesCount: number;
    cogs: number;
    additionalCosts: number;
    taxes: number;
    adsCosts: number;
    amazonFees: number;
    shipping: number;
    packaging: number;
    productCosts: number;
    orderInstallmentsValue: number;
    ordersByLogistic: OrderByLogistic[];
    commission: number;
    storageFee: number;
    buyerFee: number;
    acos: number;
    tacos: number;
    additionalCost: number
}

export interface OrderByLogistic {
    fulfillmentChannel: 'MFN' | 'AFN' | string;
    count: number;
    totalValue: number;
    logisticCost: number;
}

export interface ChartData {
    period: {
        startDate: string;
        endDate: string;
    };
    dailySales: DailySales[];
}

export interface DailySales {
    date: string;
    salesCount: number;
    totalAmount: number;
}

export interface DashboardResponse {
    period: Period;
    dashboard: Dashboard;
}

export interface orderFetchingData {
    id: string;
    status: string;
    expectedTime: number;
    startTime: string;
    sellingPartinerId: string;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

export const DashboardFinancialProvider = ({ children }: { children: ReactNode }) => {
    const navigate = useNavigate()
    const [financial, setFinancial] = useState<DashboardResponse>()
    const [sellerId, setSellerId] = useState<string>("");
    const [sellerDataUser, setSellerDataUser] = useState<SellerData>()
    const [products, setProducts] = useState<Product[]>([])
    const [chart, setChart] = useState<ChartData>()
    const [isConnected, setIsConnected] = useState(false);
    const [progress, setProgress] = useState(0)
    const [startDate, setStartDate] = useState(new Date("2020-01-01"));
    const [endDate, setEndDate] = useState(new Date());
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [orderFetchingData, setOrderFetchingData] = useState<orderFetchingData | null>(null);
    const [isLoadingStock, setIsLoadingStock] = useState<boolean>(true);
    const { getFinancialSummary, getSellerData, getOrderSearch, getStockProduct, getChartDataSales, getStatusOrdersSearch, deleteStatusOrder, updateSellerData } = useDashboardHook()
    const { isConnect } = useAmazonAuth();

    const sellerRef = useRef<SellerData | undefined>();
    useEffect(() => { sellerRef.current = sellerDataUser; }, [sellerDataUser]);

    const token = localStorage.getItem("token")!

    const setPeriod = (start: Date, end: Date) => {
        const endOfDay = new Date(end);
        endOfDay.setHours(23, 59, 59, 999);

        setStartDate(start);
        setEndDate(endOfDay);
    };

    const checkConnection = async () => {
        try {
            if (!token) {
                navigate("/login");
                return;
            }
            const response = await isConnect(token);

            if (!response?.sellingPartnerIds?.length) {
                navigate("/dashboard-connect");
                return;
            }

            setIsConnected(true);
            setSellerId(response.sellingPartnerIds[0] || "");
        } catch (error) {
            console.error("Erro ao checar conexão:", error);
            navigate("/dashboard-connect");
        }
    };

    const fetchFinance = async () => {
        const response = await getFinancialSummary(token, sellerId, startDate.toISOString(), endDate.toISOString())
        setFinancial(response?.data)
    }

    const fetchShopData = async () => {
        setIsLoading(true);
        const response = await getSellerData(token, sellerId)
        setSellerDataUser(response?.data)
        setIsLoading(false);
    }

    const fetchOrder = async () => {
        if (sellerDataUser) {
            const retroactive = !sellerDataUser.searchRetroactiveOrders;
            const response = await getOrderSearch(token, sellerId, retroactive);
            if (response?.status === 200 && retroactive) {
                await updateSellerData(token, sellerId, {
                    searchRetroactiveOrders: true
                })
            }
        }
    };

    const fetchStatusSearch = async () => {
        try {
            const response = await getStatusOrdersSearch(sellerId, token)
            const data = response?.data

            if (data) {
                data.forEach(async (item: any) => {
                    if ((item.status === "completed" && item.expectedTime === 0)) {
                        await deleteStatusOrder(item.id, token);
                    }
                })
            }

            const inProgress = Array.isArray(response?.data)
                ? response?.data.find((item: any) => item.expectedTime > 0 && item.status === "in_progress")
                : (response?.data?.status === "in_progress" ? response?.data : null);

            let completed: orderFetchingData | null = null

            if (!inProgress) {
                completed = Array.isArray(data)
                    ? data.find((item: any) => item.status === "completed" && item.expectedTime > 0)
                    : (data?.status === "completed" ? data : null);

                setOrderFetchingData(completed);
            }

            if (completed || (sellerDataUser?.searchRetroactiveOrders && !sellerRef.current?.hasBeforeOrders)) {
                setProgress(100);
                if (intervalRef.current) {
                    clearInterval(intervalRef.current);
                    intervalRef.current = null;
                }
                return;
            }

            const expectedMs = inProgress.expectedTime; // já em ms
            const startMs = new Date(inProgress.startTime).getTime();
            const nowMs = Date.now();

            const elapsedMs = nowMs - startMs;
            let progress = (elapsedMs / expectedMs) * 100;

            if (progress < 0) progress = 0;
            if (progress > 100) progress = 100;

            setProgress(Math.round(progress));

            if (expectedMs <= 0) {
                if (intervalRef.current) {
                    clearInterval(intervalRef.current);
                    intervalRef.current = null;
                }
            }
        } catch (err) {
            console.error("Erro ao buscar status:", err);

        }
    };

    const startStatusPolling = () => {
        if (intervalRef.current) return; // já rodando

        fetchStatusSearch()

        intervalRef.current = setInterval(() => {
            fetchStatusSearch();
        }, 60 * 1000); // 1 minuto
    };

    const getStockData = async () => {
        setIsLoadingStock(true);
        const filters: StockProductsQueryParams = {
            sellerId,
            limit: 100
        }
        const response = await getStockProduct(token, filters)
        setProducts(response?.data.products || [])
        setIsLoadingStock(false);
    }

    const getChartData = async () => {
        setIsLoading(true);
        const response = await getChartDataSales(token, sellerId, startDate.toISOString(), endDate.toISOString())
        setChart(response?.data)
        setIsLoading(false);
    }

    useEffect(() => {
        checkConnection()
    }, [])

    useEffect(() => {
        if (isConnected) {
            fetchShopData();
        }
    }, [isConnected])

    useEffect(() => {
        if (isConnected && sellerId) {
            fetchOrder();
            startStatusPolling(); // inicia quando necessário
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
    }, [isConnected, sellerId, sellerDataUser]);

    return (
        <DashboardContext.Provider
            value={{
                isLoadingStock,
                financialData: financial,
                isLoading,
                sellerDataUser,
                refetchDataSeller: fetchShopData,
                refetchFinancialSeller: fetchFinance,
                sellerId,
                token,
                endDate,
                setPeriod,
                startDate,
                progress,
                getStock: getStockData,
                products,
                chart,
                orderFetchingData,
                setOrderFetchingData,
                getChartData,
                isConnected
            }}
        >
            <SidebarProvider className="overflow-y-auto">
                <AppSidebar />
                <SidebarInset className="overflow-y-auto max-h-screen">
                    <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 justify-between">
                        <SidebarTrigger className="h-4 w-4" />

                        <div className="flex items-center gap-4">
                            <ModeToggle />

                            {/* {notificationDrawer ? (
              <NotificationDrawer
                className="hover:bg-accent"
                hasMore={hasMore}
                isLoading={isLoading}
                lastItemRef={lastItemRef}
                deleteNotification={deleteNotification}
                data={notifications}
              />
            ) : (
              <NotificationProductsDropdown
                className="hover:bg-accent"
                lastItemRef={lastItemRef}
                hasMore={hasMore}
                deleteNotification={deleteNotification}
                isLoading={isLoading}
                data={notifications}
              />
            )} */}
                        </div>
                    </header>
                    {children}
                </SidebarInset>
            </SidebarProvider>
        </DashboardContext.Provider>
    )
}

export const useDashboardFinancial = () => {
    const context = useContext(DashboardContext);
    if (!context) throw new Error("useDashboardContext must be used within DashboardProvider");
    return context;
};