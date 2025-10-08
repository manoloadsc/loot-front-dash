import { Api } from "@/client/api";
import { Values } from "@/components/modalDetaillsSupplier";
import { FornecedorFormValues } from "@/screens/private/supplier/Supplier";

function useSupplierHook() {
  const getSupplier = async (token: string) => {
    try {
      const res = await Api.get("/api/suppliers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.error(error);
    }
  };

  const getOneSupplier = async (token: string, id: string) => {
    try {
      const res = await Api.get(`/api/suppliers/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.error(error);
    }
  };

  const updateOneSupplier = async (
    token: string,
    id: string,
    values: Values
  ) => {
    try {
      const res = await Api.put(
        `/api/suppliers/${id}`,
        values,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res;
    } catch (error) {
      console.error(error);
    }
  };

  const getBrandFromIdSupplier = async (token: string, id: string) => {
    try {
      const res = await Api.get(`/api/suppliers/${id}/brands`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.error(error);
    }
  };

  const getProductCountFromIdSupplier = async (token: string, id: string) => {
    try {
      const res = await Api.get(`/api/suppliers/${id}/product-count`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.error(error);
    }
  };

  const createSupplies = async (
    token: string,
    values: FornecedorFormValues
  ) => {
    try {
      const res = await Api.post(`/api/suppliers`, values, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.error(error);
    }
  };

  const deleteSupplies = async (token: string, id: string) => {
    try {
      const res = await Api.delete(`/api/suppliers/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.error(error);
    }
  };

  return {
    getSupplier,
    getBrandFromIdSupplier,
    getProductCountFromIdSupplier,
    createSupplies,
    deleteSupplies,
    getOneSupplier,
    updateOneSupplier,
  };
}

export default useSupplierHook;
