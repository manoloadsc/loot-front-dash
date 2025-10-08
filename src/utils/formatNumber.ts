export function formatPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11) // DDD + número

  const ddd = digits.slice(0, 2)
  const first = digits.slice(2, 7)
  const last = digits.slice(7, 11)

  let formatted = "+55"
  if (ddd) formatted += ` ${ddd}`
  if (first) formatted += ` ${first}`
  if (last) formatted += `-${last}`

  return formatted
}

export function unmaskPhone(value: string): string {
  return value.replace(/\D/g, "") // remove tudo que não é número
}

export function safeDivide(numerator: number, denominator: number): number {
  if (!denominator || isNaN(denominator) || denominator === 0) {
    return 0;
  }

  const result = numerator / denominator;
  return isFinite(result) ? result : 0;
}

export function formatCurrencyBRL(value: number | null | undefined): string {
  if (typeof value !== "number" || isNaN(value)) return "R$ 0,00";

  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}