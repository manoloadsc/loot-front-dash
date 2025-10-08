export interface Order {
  BuyerInfo?: {
    BuyerEmail?: string;
    BuyerCounty?: string;
  };
  AmazonOrderId: string;
  SellerOrderId?: string;
  EarliestShipDate: string;
  LatestShipDate: string;
  PurchaseDate: string;
  SalesChannel: string;
  EarliestDeliveryDate?: string;
  OrderStatus: "Shipped" | "Pending" | "Canceled" | string;
  OrderType: string;
  FulfillmentChannel: string;
  IsPremiumOrder: boolean;
  IsPrime: boolean;
  IsBusinessOrder: boolean;
  IsReplacementOrder: string;
  IsSoldByAB: boolean;
  IsISPU: boolean;
  IsAccessPointOrder: boolean;
  IsGlobalExpressEnabled: boolean;
  HasRegulatedItems: boolean;
  NumberOfItemsShipped: number;
  NumberOfItemsUnshipped: number;
  ShipServiceLevel: string;
  ShipmentServiceLevelCategory: string;
  MarketplaceId: string;
  LastUpdateDate: string;
  LatestDeliveryDate?: string;
  EasyShipShipmentStatus?: string;

  // Campos opcionais
  ShippingAddress?: Address;
  OrderTotal?: CurrencyAmount;
  PaymentMethod?: string;
  PaymentMethodDetails?: string[];
  ElectronicInvoiceStatus?: string;
  AutomatedShippingSettings?: {
    HasAutomatedShippingSettings: boolean;
  };
  DefaultShipFromLocationAddress?: AddressWithName;

  OrderItems: OrderItems[];
}

interface Address {
  StateOrRegion?: string;
  PostalCode: string;
  City?: string;
  CountryCode?: string;
  County?: string;
}

interface AddressWithName extends Address {
  AddressLine1?: string;
  AddressLine2?: string;
  Name?: string;
}

interface CurrencyAmount {
  CurrencyCode: string;
  Amount: string;
}

interface OrderItems {
  ASIN: string;
  SellerSKU: string;
  Title: string;
  OrderItemId: string;
  QuantityOrdered: number;
  QuantityShipped: number;
  IsGift: string;
  IsTransparency: boolean;
  ConditionId?: string;
  ConditionSubtypeId?: string;

  ProductInfo?: {
    NumberOfItems?: string;
  };
  BuyerInfo?: Record<string, unknown>;

  ItemPrice?: CurrencyAmount;
  ItemTax?: CurrencyAmount;
  PromotionDiscount?: CurrencyAmount;
  PromotionDiscountTax?: CurrencyAmount;
  ShippingPrice?: CurrencyAmount;
  ShippingTax?: CurrencyAmount;
  ShippingDiscount?: CurrencyAmount;
  ShippingDiscountTax?: CurrencyAmount;

  BuyerRequestedCancel?: {
    IsBuyerRequestedCancel: string;
    BuyerCancelReason: string;
  };
}

export interface Batch {
  id: string;
  title: string;
  asin: string;
  skuInternal: string;
  sellerId: string;
  currentQuantity: number;
  quantityPurchased: number;
  purchaseDate: string;
  price: number;
  cost: number;
  additionalCost: number;
  isAutoLinked: boolean;
  linkedAt: string;
  createdAt: string;
  updatedAt: string;
  haveInstallmentFee: boolean;
  sales: any[];
}
export interface AmazonOrder {
  id: string;
  purchaseDate: string; // ISO string
  orderStatus: string;
}

export interface SellerProductDetails {
  asin: string;
  brand: string;
  category: string;
  createdAt: string;
  height: number;
  id: string;
  image: string;
  length: number;
  model: string;
  name: string;
  subcategory: string;
  upc: string | null;
  updatedAt: string;
  weight: number;
  width: number;

}

export interface SellerProduct {
  asin: string;
  skuExternal: string;
  skuInternal: string | null;
  name: string;
  details: SellerProductDetails;
  batches: Batch[];
  orderItems: {
    price: number;
  }[];
}

export interface OrderItemWithBatches {
  id: string;
  name: string;
  asin: string;
  skuExternal: string;
  numberOfItems: number;
  quantityShipped: number;
  quantityOrdered: number;
  isCancelled: boolean;
  currency: string;
  price: number;
  tax: number;
  shippingPrice: number;
  shippingTax: number;
  shippingDiscount: number;
  promotionDiscount: number;
  promotionTax: number;
  codFee: number;
  codFeeDiscount: number;
  initialCost: number | null;
  amazonOrderId: string;
  sellerProductAsin: string;
  amazonOrder: AmazonOrder;
  sellerProduct: SellerProduct;
  batchSales: any[]; // Se souber o tipo, substitua `any` por algo mais específico
  batches: Batch[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductDetails {
  id: string;
  asin: string;
  name: string;
  image: string;
  upc: string | null;
  category: string;
  subcategory: string;
  brand: string;
  model: string;
  weight: number;
  width: number;
  length: number;
  height: number;
  fbaFee: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  price: number;
  productName: string;
}

export interface ProductCount {
  batches: number;
  orderItems: number;
}

export interface Product {
  asin: string;
  name: string;
  quantityInAmazon: number;
  skuInternal: string | null;
  skuExternal: string;
  sellerId: string;
  initialCost: number | null;
  createdAt: string;
  updatedAt: string;
  details: ProductDetails;
  batches: Batch[]; // Substitua por um tipo apropriado se souber a estrutura dos lotes
  orderItems: OrderItem[];
  _count: ProductCount;
}

export interface CampaignMetrics {
  campaignName: string;
  acos: number;            // Advertising Cost of Sales (%)
  tacos: number;           // Total Advertising Cost of Sales (%)
  dailyValue: number;      // Orçamento diário / valor diário
  costPerSale: number;     // Custo por venda
  totalRevenue: number;    // Receita total atribuída
  conversionRate: number;  // Taxa de conversão (%)
  salesCount: number;      // Número de vendas
}

interface Period {
  startDate: string; // ISO 8601
  endDate: string;   // ISO 8601
}

/** Agregados financeiros do período */
interface DashboardAdsData {
  cost: number;
  totalAdsSales: number;
  brandsCost: number;
  adsRevenue: number;
  totalRevenue: number;
  netProfit: number;
  acos: number;            // Advertising Cost of Sales (%)
  tacos: number;
}

export interface DashboardAdsSummary {
  period: Period;
  data: DashboardAdsData;
}
