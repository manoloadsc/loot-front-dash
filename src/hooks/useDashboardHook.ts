import { Api } from "@/client/api";
import { ProductFormValues } from "@/components/modalNewBatch/NewBatch";
import { Values } from "@/screens/private/dashboard/Dashboard";

export interface OrderQueryParams {
  take?: number; // Número de registros para retornar
  skip?: number; // Número de registros para pular (paginação)
  startDate?: string; // Filtro por data de início (ISO string)
  endDate?: string; // Filtro por data de fim (ISO string)
  productAsin?: string; // Filtro por ASIN do produto
  maxPrice?: number; // Filtro de preço máximo
  minPrice?: number; // Filtro de preço mínimo
  status?: string;
  asin?: string; // Filtro por status do pedido
  sellerId: string; // ID do vendedor (obrigatório)
}

export interface BatchFilters {
  limit?: number; // Items per page (1-100)
  page?: number; // Page number (min 1)
  sortOrder?: "asc" | "desc"; // Sort order (ascendente ou descendente)
  sortBy?: string; // Campo de ordenação (ex: "title", "purchaseDate", etc.)
  purchaseDateTo?: string; // Data de compra até (ISO)
  purchaseDateFrom?: string; // Data de compra de (ISO)
  maxStock?: number; // Estoque máximo
  minStock?: number; // Estoque mínimo
  skuInternal?: string; // SKU interno
  asin?: string; // Código ASIN do produto
  title?: string; // Título do lote
  search?: string; // Termo de busca livre
  id: string;
  sellerId: string; // ID do vendedor (obrigatório)
}

export interface OrderSallesQueryParams {
  take?: number;
  skip?: number;
  startDate?: string; // formato ISO: yyyy-MM-ddTHH:mm:ssZ
  endDate?: string; // formato ISO: yyyy-MM-ddTHH:mm:ssZ
  productAsin?: string;
  maxPrice?: number;
  fulfillmentChannel?: string;
  minPrice?: number;
  status?: string;
  search?: string
  sellerId: string; // obrigatório
}

export interface StockProductsQueryParams {
  limit?: number; // Itens por página (1-100)
  page?: number; // Número da página
  sortOrder?: "asc" | "desc"; // Direção da ordenação
  sortBy?: "name" | "asin" | "createdAt" | "updatedAt" | "quantityInAmazon" | "hasLinkedBatches"; // Campo para ordenar
  hasStock?: boolean; // Filtro por estoque disponível
  brand?: string; // Filtro por marca
  category?: string; // Filtro por categoria
  skuExternal?: string; // Filtro por SKU externo
  skuInternal?: string; // Filtro por SKU interno
  name?: string; // Filtro por nome do produto
  asin?: string; // Filtro por ASIN
  sellerId: string; // (obrigatório) ID do vendedor
}

function useDashboardHook() {
  const getFinancialSummary = async (
    token: string,
    sellerID: string,
    startDate: string,
    endDate: string
  ) => {
    try {
      const res = await Api.get(`/api/dashboard/finance/${sellerID}`, {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          startDate,
          endDate,
        },
      });
      return res;
    } catch (error) {
      console.error("Erro em getSalesHistory", error);
    }
  };

  const getChartDataSales = async (
    token: string,
    sellerID: string,
    startDate: string,
    endDate: string
  ) => {
    try {
      const res = await Api.get(`/api/dashboard/finance/${sellerID}/daily-sales`, {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          startDate,
          endDate,
        },
      });
      return res
    } catch (error) {
      console.log(error)
    }
  };

  const getSellerData = async (token: string, sellerID: string) => {
    try {
      const res = await Api.get(`/api/dashboard/seller/${sellerID}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.error("Erro em getSalesHistory", error);
    }
  };

  const updateSellerData = async (
    token: string,
    sellerID: string,
    values: Values
  ) => {
    const formatedValues = { ...values };
    try {
      const res = await Api.put(
        `/api/dashboard/seller/${sellerID}`,
        formatedValues,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res;
    } catch (error: any) {
      console.error("Erro", error.message);
    }
  };

  const getOrderSearch = async (
    token: string,
    sellerID: string,
    retroactive: boolean
  ) => {
    try {
      const res = await Api.get(
        `/api/dashboard/order/search/${sellerID}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { retroactive },
        }
      );
      return res;
    } catch (error: any) {
      console.error("Erro em getSalesHistory", error.messa4);
    }
  };

  const getStatusOrdersSearch = async (sellerId: string, token: string) => {
    try {
      const res = await Api.get(
        `api/dashboard/seller/${sellerId}/fetching-status`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res;
    } catch (error) {
      console.log(error)
    }
  }

  const deleteStatusOrder = async (id: string, token: string) => {
    try {
      const res = await Api.delete(
        `/api/dashboard/order/fetching/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res;
    } catch (error) {
      
    }
  }

  const createBatch = async (
    token: string,
    sellerId: string,
    values: ProductFormValues,
    asin: string,
    price: number
  ) => {
    const { additionalCost, cost, quantityPurchased, title, haveInstallmentFee } = values;

    const formatedValues = {
      additionalCost,
      cost,
      quantityPurchased,
      title,
      asin,
      price,
      haveInstallmentFee
    };

    try {
      const res = await Api.post(
        `/api/dashboard/stock/batch/${sellerId}`,
        formatedValues,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res;
    } catch (error: any) {
      console.error("Erro em getSalesHistory", error.message);
    }
  };

  const connectBatch = async (
    sellerId: string,
    token: string,
    asin: string
  ) => {
    try {
      const res = await Api.put(
        `/api/dashboard/stock/connect/${sellerId}/${asin}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return res;
    } catch (error: any) {
      console.error("Erro em getSalesHistory", error.message);
    }
  };

  const getBatches = async (token: string, id: string, sellerId: string) => {
    try {
      const res = await Api.get(
        `/api/dashboard/stock/batch/${sellerId}/filtered`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: {
            id,
          },
        }
      );

      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const getSalesHistory = async (
    token: string,
    filters: OrderSallesQueryParams
  ) => {
    try {
      const res = await Api.get(`api/dashboard/order/list`, {
        headers: { Authorization: `Bearer ${token}` },
        params: filters,
      });
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  const getStockProduct = async (
    token: string,
    filters: StockProductsQueryParams
  ) => {
    try {
      const response = await Api.get(
        `/api/dashboard/stock/products/${filters.sellerId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: filters,
        }
      );

      return response;
    } catch (error) {
      console.log(error);
    }
  };

  const getOneStockProduct = async (
    token: string,
    asin: string,
    sellerId: string
  ) => {
    try {
      const response = await Api.get(
        `/api/dashboard/stock/product/${sellerId}/${asin}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return response;
    } catch (error) {
      console.log(error);
    }
  };

  const updateOneProductStock = async (
    token: string,
    sellerId: string,
    asin: string,
    skuInternal?: string,
    initialCost?: number
  ) => {
    const payload: Record<string, any> = {};

    if (skuInternal) payload.skuInternal = skuInternal;
    if (typeof initialCost === "number" && !isNaN(initialCost)) payload.initialCost = initialCost;

    try {
      const response = await Api.put(
        `/api/dashboard/stock/product/${sellerId}/${asin}`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return response;
    } catch (error) {
      console.error("Erro ao atualizar produto:", error);
      throw error;
    }
  };

  const addEventualCost = async(id: string, token: string, eventualCost: number) => {
    try {
      const response = await Api.patch(
        `/api/dashboard/order/${id}/eventual-cost`,
        { eventualCost },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return response;
    } catch (error) {
      console.error("Erro ao adicionar custo eventual:", error);
      throw error;
    }
  }

  const deleteBatch = async (sellerId: string, token: string, id: string) => {
    try {
      const response = await Api.delete(
        `/api/dashboard/stock/batch/${sellerId}/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return response;
    } catch (error) {
      console.log(error);
    }
  };

  const updateBatch = async (
    token: string,
    sellerId: string,
    id: string,
    values: ProductFormValues
  ) => {
    try {
      const response = await Api.put(
        `/api/dashboard/stock/batch/${sellerId}/${id}`,
        values,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return response;
    } catch (error) {
      console.log(error);
    }
  };

  const deleteSeller = async (sellerId: string, token: string) => {
    try {
      const response = await Api.delete(`/api/dashboard/delete-seller`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: {
            sellerId
          }
        }
      )
      return response
    } catch (error) {
      console.log(error)
    }
  }

  return {
    getFinancialSummary,
    getChartDataSales,
    getSellerData,
    updateSellerData,
    getOrderSearch,
    createBatch,
    connectBatch,
    getBatches,
    getSalesHistory,
    getStockProduct,
    getOneStockProduct,
    updateOneProductStock,
    updateBatch,
    deleteBatch,
    deleteSeller,
    getStatusOrdersSearch,
    deleteStatusOrder,
    addEventualCost
  };
}

export default useDashboardHook;
