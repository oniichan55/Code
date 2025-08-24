// src/utils/calculations.ts
import { InstallmentOption } from "../types/billPayment";

/**
 * Calcula as opções de parcelamento para um boleto
 */
export function calculateInstallmentOptions(originalAmount: number): InstallmentOption[] {
  const options: InstallmentOption[] = [];

  // Configuração das taxas de juros por parcela
  const interestRates = {
    1: 0, // À vista - sem juros
    2: 2.5, // 2x - 2.5% a.m.
    3: 2.8, // 3x - 2.8% a.m.
    4: 3.0, // 4x - 3.0% a.m.
    5: 3.2, // 5x - 3.2% a.m.
    6: 3.5, // 6x - 3.5% a.m.
    7: 3.7, // 7x - 3.7% a.m.
    8: 4.0, // 8x - 4.0% a.m.
    9: 4.2, // 9x - 4.2% a.m.
    10: 4.5, // 10x - 4.5% a.m.
    11: 4.7, // 11x - 4.7% a.m.
    12: 5.0, // 12x - 5.0% a.m.
  };

  // Gerar opções de 1x até 12x
  for (let installments = 1; installments <= 12; installments++) {
    const monthlyRate = (interestRates[installments as keyof typeof interestRates] || 5.0) / 100;

    let totalAmount: number;
    let installmentAmount: number;

    if (installments === 1) {
      // À vista - sem juros
      totalAmount = originalAmount;
      installmentAmount = originalAmount;
    } else {
      // Cálculo com juros compostos (sistema Price)
      const factor = Math.pow(1 + monthlyRate, installments);
      const coefficient = (factor * monthlyRate) / (factor - 1);

      installmentAmount = originalAmount * coefficient;
      totalAmount = installmentAmount * installments;
    }

    // Data da primeira parcela (próximo mês)
    const firstDueDate = new Date();
    firstDueDate.setMonth(firstDueDate.getMonth() + 1);
    firstDueDate.setDate(15); // Todo dia 15

    options.push({
      installments,
      installmentAmount: Math.round(installmentAmount * 100) / 100, // Arredondar para 2 casas
      totalAmount: Math.round(totalAmount * 100) / 100,
      interestRate: monthlyRate * 100,
      firstDueDate: firstDueDate.toISOString().split("T")[0], // YYYY-MM-DD
    });
  }

  return options;
}

/**
 * Calcula o valor total com juros
 */
export function calculateTotalWithInterest(principal: number, monthlyRate: number, months: number): number {
  if (months === 1) return principal;

  const factor = Math.pow(1 + monthlyRate, months);
  const installmentValue = (principal * (factor * monthlyRate)) / (factor - 1);

  return installmentValue * months;
}

/**
 * Calcula a economia em relação ao parcelamento máximo
 */
export function calculateSavings(currentTotal: number, maxTotal: number): { amount: number; percentage: number } {
  const amount = maxTotal - currentTotal;
  const percentage = (amount / maxTotal) * 100;

  return {
    amount: Math.max(0, amount),
    percentage: Math.max(0, percentage),
  };
}

/**
 * Formata taxa de juros para exibição
 */
export function formatInterestRate(rate: number): string {
  return `${rate.toFixed(1)}% a.m.`;
}

/**
 * Calcula CET (Custo Efetivo Total) anual
 */
export function calculateCET(monthlyRate: number): number {
  return (Math.pow(1 + monthlyRate / 100, 12) - 1) * 100;
}

/**
 * Gera o cronograma de parcelas
 */
export function generateInstallmentSchedule(
  amount: number,
  installments: number,
  firstDueDate: string,
): Array<{
  number: number;
  amount: number;
  dueDate: string;
  status: "pending" | "paid" | "overdue";
}> {
  const schedule = [];
  const installmentAmount = amount / installments;
  const baseDate = new Date(firstDueDate);

  for (let i = 0; i < installments; i++) {
    const dueDate = new Date(baseDate);
    dueDate.setMonth(dueDate.getMonth() + i);

    schedule.push({
      number: i + 1,
      amount: Math.round(installmentAmount * 100) / 100,
      dueDate: dueDate.toISOString().split("T")[0],
      status: "pending" as const,
    });
  }

  return schedule;
}

/**
 * Valida se um valor pode ser parcelado
 */
export function canInstallment(amount: number): {
  canInstall: boolean;
  reason?: string;
  maxInstallments?: number;
} {
  const minAmount = 50; // Valor mínimo para parcelamento
  const maxAmount = 50000; // Valor máximo para parcelamento
  const minInstallmentValue = 25; // Valor mínimo por parcela

  if (amount < minAmount) {
    return {
      canInstall: false,
      reason: `Valor mínimo para parcelamento: R$ ${minAmount.toFixed(2)}`,
    };
  }

  if (amount > maxAmount) {
    return {
      canInstall: false,
      reason: `Valor máximo para parcelamento: R$ ${maxAmount.toFixed(2)}`,
    };
  }

  // Calcular número máximo de parcelas baseado no valor mínimo por parcela
  const maxInstallments = Math.floor(amount / minInstallmentValue);

  return {
    canInstall: true,
    maxInstallments: Math.min(maxInstallments, 12),
  };
}

/**
 * Calcula desconto para pagamento à vista
 */
export function calculateCashDiscount(amount: number): {
  discountPercentage: number;
  discountAmount: number;
  finalAmount: number;
} {
  const discountPercentage = 2.5; // 2.5% de desconto à vista
  const discountAmount = amount * (discountPercentage / 100);
  const finalAmount = amount - discountAmount;

  return {
    discountPercentage,
    discountAmount: Math.round(discountAmount * 100) / 100,
    finalAmount: Math.round(finalAmount * 100) / 100,
  };
}
