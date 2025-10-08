  export const getFulfillmentLabel = (channel: "AFN" | "MFN" | string) => {
    return channel === "AFN" ? "FBA - Logística da Amazon" : "FBM - Logística do Vendedor";
  };

  export const getStatusColor = (status: string): string => {
    switch (status) {
      case "PendingAvailability":
      case "Pending":
        return "bg-yellow-500 text-white"; // amarelo

      case "Unshipped":
      case "PartiallyShipped":
        return "bg-orange-500 text-white"; // laranja

      case "Shipped":
      case "InvoiceUnconfirmed":
        return "bg-green-600 text-white"; // verde

      case "Canceled":
      case "Unfulfillable":
        return "bg-red-600 text-white"; // vermelho

      default:
        return "bg-gray-500 text-white"; // fallback cinza
    }
  };

  export const translateStatusToPt = (status: string): string => {
    switch (status) {
      case "PendingAvailability":
        return "Aguardando Disponibilidade";

      case "Pending":
        return "Pendente";

      case "Unshipped":
        return "Não Enviado";

      case "PartiallyShipped":
        return "Parcialmente Enviado";

      case "Shipped":
        return "Enviado";

      case "InvoiceUnconfirmed":
        return "Fatura Não Confirmada";

      case "Canceled":
        return "Cancelado";

      case "Unfulfillable":
        return "Não Atendível";

      default:
        return "Desconhecido";
    }
  };

  export const formatCurrencyBRLMask = (value: string ): string => {
  const cleaned = value.replace(/\D/g, "");
  const numeric = Number(cleaned) / 100;

  return numeric.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};