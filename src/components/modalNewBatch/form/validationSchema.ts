import * as Yup from "yup";

const parseCurrencyString = (value: any) => {
  if (typeof value === "string") {
    const clean = value.replace(/[^\d,]/g, "").replace(",", ".");
    return parseFloat(clean);
  }
  return value;
};

export const validationSchema = Yup.object().shape({
  cost: Yup.number()
    .transform((_value, originalValue) => parseCurrencyString(originalValue))
    .typeError("O custo do produto deve ser um número")
    .moreThan(0, "O custo do produto deve ser maior que zero")
    .required("O custo do produto é obrigatório"),

  additionalCost: Yup.number()
    .transform((_value, originalValue) => parseCurrencyString(originalValue))
    .typeError("O custo adicional deve ser um número")
    .min(0, "O custo adicional não pode ser negativo")
    .required("O custo adicional é obrigatório"),

  title: Yup.string()
    .min(1, "O nome do lote não pode estar vazio")
    .required("O nome do lote é obrigatório"),

  quantityPurchased: Yup.number()
    .typeError("A quantidade comprada deve ser um número")
    .min(1, "A quantidade comprada deve ser no mínimo 1")
    .required("A quantidade comprada é obrigatória"),

  skuInternal: Yup.string()
    .min(1, "O SKU não pode estar vazio")
    .required("O SKU interno é obrigatório"),
});
