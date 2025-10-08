import { Api } from "@/client/api";
import { PlanilhaFormValues } from "@/screens/private/list-product-supplies/ListProductSupplies";

function useSpreadsheetsHook() {
  const getAllSpreadsheets = async (token: string) => {
    try {
      const res = await Api.get("api/supplier-spreadsheets/all-with-products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const deleleSpreadsheets = async (id: string, token: string) => {
    try {
      const res = await Api.delete(`api/supplier-spreadsheets/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const addSpreadSheet = async (token: string, values: PlanilhaFormValues) => {
    const formData = new FormData();
    formData.append("supplierId", values.supplierId);
    formData.append("categoria", values.categoria);
    if (values.file) {
      formData.append("file", values.file);
    }
    try {
      const res = await Api.post("api/supplier-spreadsheets/upload", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  return {
    getAllSpreadsheets,
    deleleSpreadsheets,
    addSpreadSheet,
  };
}

export default useSpreadsheetsHook;
