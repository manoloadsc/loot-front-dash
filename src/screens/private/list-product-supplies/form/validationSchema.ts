import * as Yup from 'yup';

export const planilhaValidationSchema = Yup.object().shape({
  supplierId: Yup.string().required("Fornecedor é obrigatório"),
  categoria: Yup.string().required("Categoria é obrigatória"),
  file: Yup.mixed()
    .required("É necessário fazer o upload de um arquivo"),
});