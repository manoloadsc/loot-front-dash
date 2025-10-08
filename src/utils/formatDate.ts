import { format } from "date-fns";

export function formatarDataBR(dataIso: string): string {
  const data = new Date(dataIso);
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0"); // mês começa em 0
  const ano = data.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

export const formatDateTime = (dateString: string) => {
  const date = new Date(dateString);
  return format(date, "dd/MM/yyyy HH:mm");
};

export const formatDateTimeChart = (dateString: string) => {
  const [year, month, day] = dateString.split("-")
  
  return `${day}/${month}/${year}`;
};
