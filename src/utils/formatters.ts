// src/utils/formatters.ts - VERIFICAR SE TEM ESSAS FUNÇÕES
export function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatBarcode(barcode: string): string {
  // Remove tudo que não é número
  const numbers = barcode.replace(/\D/g, "");

  // Formata como linha digitável: 00000.00000 00000.000000 00000.000000 0 00000000000000
  if (numbers.length >= 44) {
    return `${numbers.slice(0, 5)}.${numbers.slice(5, 10)} ${numbers.slice(10, 15)}.${numbers.slice(15, 21)} ${numbers.slice(21, 26)}.${numbers.slice(26, 32)} ${numbers.slice(32, 33)} ${numbers.slice(33, 47)}`;
  }

  return numbers;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("pt-BR");
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}
