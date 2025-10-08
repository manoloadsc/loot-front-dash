import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import useDashboardHook, { OrderSallesQueryParams, StockProductsQueryParams } from "@/hooks/useDashboardHook"
import useAmazonAuth from "@/hooks/useAmazonAuth"
import { Batch } from "@/types/dashboardTypes";
import { SellerData } from "./DashboardContext";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

export interface SellerProductDetails {
    name: string;
    image: string;
    fbaFee: number | null
    asin: string;
    skuExternal: string
}

export interface SellerProduct {
    asin: string;
    name: string;
    details: SellerProductDetails;
    batches: Batch[];
    skuExternal: string;
    quantityInAmazon: number
}

export interface OrderItem {
    asin: string;
    productName: string;
    price: number;
    quantityOrdered: number;
    quantityShipped: number;
    sellerProduct: SellerProduct;
    shippingPrice: number;
    shippingDiscount: number;
    shippingTax: number;
}

export interface SellingPartner {
    buyerFee: number;
    sellerFee: number;
}

export interface Order {
    id: string;
    orderStatus: string;
    fulfillmentChannel: string;
    purchaseDate: string;
    lastUpdateDate: string;
    commission: number;
    fee: number;
    eventualCost: number | null
    isBeforeOrder: boolean;
    paymentMethodDetails: string[];
    amount: number;
    sellingPartner: SellingPartner;
    orderItems: OrderItem[];
    default?: Order; // auto-recursivo, pois "default" tem mesma estrutura de Order
}

export interface OrdersResponse {
    orders: Order[];
    total: number;
    page: number;
    pageSize: number;
    hasMore: boolean;
}

type DashboardProductContextType = {
    isLoading: boolean;
    token: string;
    sellerId: string;
    setTake: (value: number) => void;
    setSkip: (value: number) => void;
    setPageOrder: (value: number) => void;
    sellerDataUser?: SellerData;
    products: SellerProduct[]
    sales: Order[]
    take: number;
    skip: number;
    pageOrder: number;
    getStockData: () => void;
    getSales: () => void;
    setPeriod: (start: Date, end: Date) => void;
    startDate: Date;
    endDate: Date;
    logisticsFilter: string
    setLogisticsFilter: (value: string) => void;
    statusFilter: string
    setStatusFilter: (value: string) => void;
    filtersSearch: string
    setFiltersSearch: (value: string) => void;
    totalOrders: number
    totalPagesOrder: number
}

const DashboardContext = createContext<DashboardProductContextType | null>(null);

export const DashboardProductProvider = ({ children }: { children: ReactNode }) => {
    const [isConnected, setIsConnected] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [startDate, setStartDate] = useState(new Date("2020-01-01"));
    const [endDate, setEndDate] = useState(new Date());
    const [products, setProducts] = useState<SellerProduct[]>([])
    const [logisticsFilter, setLogisticsFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [filtersSearch, setFiltersSearch] = useState("");
    const [sales, setSales] = useState<Order[]>([])
    const [sellerId, setSellerId] = useState<string>("");
    const [sellerDataUser, setSellerDataUser] = useState<SellerData>()
    const [take, setTake] = useState(10)
    const [pageOrder, setPageOrder] = useState(1)
    const [totalOrders, setTotalOrders] = useState(0)
    const [totalPagesOrder, setTotalPagesOrder] = useState(0)
    const [skip, setSkip] = useState(0)
    const { getSalesHistory, getStockProduct, getSellerData } = useDashboardHook()
    const { isConnect } = useAmazonAuth();

    const setPeriod = (start: Date, end: Date) => {
        const endOfDay = new Date(end);
        endOfDay.setHours(23, 59, 59, 999);

        setStartDate(start);
        setEndDate(endOfDay);
    };

    const token = localStorage.getItem("token")!

    const fetchShopData = async () => {
        setIsLoading(true);
        const response = await getSellerData(token, sellerId)
        setSellerDataUser(response?.data)
        setIsLoading(false);
    }

    const checkConnection = async () => {
        const response = await isConnect(token)

        if (response.sellingPartnerIds.length === 0) {
            window.location.href = "/dashboard-connect"
        } else {
            setIsConnected(true)
            setSellerId(response.sellingPartnerIds[0] || "");
        }
    }

    const getStockData = async () => {
        const filters: StockProductsQueryParams = {
            sellerId,
            sortBy: "hasLinkedBatches",
            limit: 200
        }
        const response = await getStockProduct(token, filters)
        setProducts(response?.data.products || [])

    }

    const getSales = async () => {
        startDate.setHours(0, 0, 0, 0);

        const start = startDate.toISOString()
        const end = endDate.toISOString()

        const filters: OrderSallesQueryParams = {
            sellerId,
            skip,
            take: take,
            startDate: start,
            endDate: end,
            fulfillmentChannel: logisticsFilter !== "all" ? logisticsFilter : "",
            status: statusFilter !== "all" ? statusFilter : "",
            search: filtersSearch
        };

        const response = await getSalesHistory(token, filters);
        const orders = response.orders ?? [];
        setTotalOrders(response.total);
        setTotalPagesOrder(response.totalPages)
        setSales(orders);
    };

    useEffect(() => {
        checkConnection()
    }, [])

    useEffect(() => {
        if (isConnected) {
            getSales()
            getStockData()
            fetchShopData()
        }
    }, [isConnected, skip]);

    useEffect(() => {
        getSales()
    }, [startDate, endDate, logisticsFilter, statusFilter, filtersSearch])

    return (
        <DashboardContext.Provider
            value={{
                isLoading,
                getSales,
                sellerId,
                token,
                setTake: setTake,
                setSkip: setSkip,
                products,
                endDate,
                setPeriod,
                startDate,
                skip,
                take,
                sellerDataUser,
                getStockData,
                sales,
                logisticsFilter,
                setLogisticsFilter,
                setStatusFilter,
                statusFilter,
                filtersSearch,
                setFiltersSearch,
                totalOrders,
                totalPagesOrder,
                pageOrder,
                setPageOrder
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

export const useDashboardProduct = () => {
    const context = useContext(DashboardContext);
    if (!context) throw new Error("useDashboardContext must be used within DashboardProvider");
    return context;
};