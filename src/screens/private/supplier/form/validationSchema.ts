import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
    name: Yup.string().required("Campo obrigatório"),
    cnpj: Yup.string().test('is-valid-cnpj', "CNPJ inválido", (value) => {
        if(!value) return false
        return isValidCNPJ(value)
    }),
    state: Yup.string().required("Campo obrigatório"),
    site: Yup.string().required("Campo obrigatório"),
    number: Yup.string().required("Campo obrigatório"),
    category: Yup.string().required("Campo obrigatório"),
    notes: Yup.string()
})

function isValidCNPJ(cnpj: string): boolean {
  cnpj = cnpj.replace(/[^\d]+/g, '')

  if (cnpj.length !== 14) return false

  if (/^(\d)\1+$/.test(cnpj)) return false // rejeita repetidos

  let tamanho = cnpj.length - 2
  let numeros = cnpj.substring(0, tamanho)
  let digitos = cnpj.substring(tamanho)
  let soma = 0
  let pos = tamanho - 7

  for (let i = tamanho; i >= 1; i--) {
    soma += +numeros.charAt(tamanho - i) * pos--
    if (pos < 2) pos = 9
  }

  let resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11)
  if (resultado !== +digitos.charAt(0)) return false

  tamanho += 1
  numeros = cnpj.substring(0, tamanho)
  soma = 0
  pos = tamanho - 7

  for (let i = tamanho; i >= 1; i--) {
    soma += +numeros.charAt(tamanho - i) * pos--
    if (pos < 2) pos = 9
  }

  resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11)
  return resultado === +digitos.charAt(1)
}