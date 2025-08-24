import { QueryClient } from "@tanstack/react-query";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { VerifyRegistrationDataModel } from "@/Model/VerifyRegistrationModel";
import { FormDataRegisterWithStep } from "@/provider/MultiStepStateProvider";
import { queryClient } from "@/provider/TansTackProvider";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const errorMessages = [
  {
    status: "BAD_REQUEST",
    message: "Credenciais inválidas ou ausentes",
  },
  {
    status: "Unauthorized",
    message: "Token inválido/expirado ou não fornecido",
  },
  {
    status: "Forbidden",
    message: "Acesso negado (permissões insuficientes)",
  },
  {
    status: "Not Found",
    message: "Recurso de autenticação não encontrado",
  },
];

export function verifyAttributes(data: any, attributes: string[]) {
  return attributes.every((attr) => data[attr] == "" || data[attr] == 0);
}

export function updateVerifyRegistration(id: string, step: number) {
  const keyQuerieDataVerify = ["verify-registration", id];
  queryClient.setQueryData(keyQuerieDataVerify, (dataVerify: ResponseModel<VerifyRegistrationDataModel>) => {
    if (!dataVerify) {
      return;
    }

    const { data, message } = dataVerify;
    return {
      message,
      data: {
        ...data,
        step: step,
      },
    };
  });
}

export function filterProposalsInCurrentMonth(proposal: any, isAdmin: boolean) {
  const currentDate = new Date();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

  // Verificação de segurança para proposal
  if (!proposal) return false;

  // Assumindo que dataProposta é uma string no formato YYYY-MM-DD ou que pode ser parseada diretamente por new Date()
  // Ajuste o parsing da data conforme o formato real de dataProposta
  const proposalDateStr = isAdmin ? proposal.hcredStatus?.dataProposta : proposal.dataProposta;
  const proposalDate = getSafeDate(proposalDateStr);

  if (!proposalDate) return false;

  proposalDate.setHours(0, 0, 0, 0); // Normaliza para o início do dia para a comparação
  return proposalDate >= firstDayOfMonth && proposalDate <= lastDayOfMonth;
}

function getSafeDate(dateInput: string | Date): Date | null {
  if (!dateInput) return null;
  let date;
  if (typeof dateInput === "string") {
    // Tenta normalizar formatos comuns como DD/MM/YYYY para YYYY-MM-DD antes de criar o Date
    let normalizedDateStr = dateInput;
    if (dateInput.includes("/")) {
      const parts = dateInput.split("/");
      if (parts.length === 3) {
        // Assumindo DD/MM/YYYY -> YYYY-MM-DD
        normalizedDateStr = `${parts[2]}-${parts[1]}-${parts[0]}`;
      }
    }
    date = new Date(normalizedDateStr);
  } else if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    return null;
  }
  return isNaN(date.getTime()) ? null : date;
}

function parseAndFormatDate(dateStr: string | Date | undefined): string {
  if (!dateStr) return "-";
  try {
    const date = new Date(dateStr);
    // Simples formatação para DD/MM/YYYY. Use date-fns para formatação robusta e i18n.
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Meses são 0-indexed
    const year = date.getFullYear();
    if (isNaN(day as any) || isNaN(month as any) || isNaN(year)) return typeof dateStr === "string" ? dateStr : "-"; // Retorna original se o parsing falhar
    return `${day}/${month}/${year}`;
  } catch {
    return typeof dateStr === "string" ? dateStr : "-"; // Retorna original em caso de erro
  }
}

export function getLatestOperationDate(data: any[] | undefined, isAdmin: boolean): string {
  if (!data || data.length === 0) {
    return "-";
  }
  const sortedData = [...data]
    .map((p) => ({ ...p, parsedDate: getSafeDate(isAdmin ? p.hcredStatus?.dataProposta : p.dataProposta) }))
    .filter((p) => p.parsedDate) // Remove itens onde a data não pôde ser parseada
    .sort((a, b) => (b.parsedDate as Date).getTime() - (a.parsedDate as Date).getTime());

  if (sortedData.length === 0) return "-";
  // Retorna a data original da proposta mais recente, mas formatada.
  return parseAndFormatDate(isAdmin ? sortedData[0].hcredStatus.dataProposta : sortedData[0].dataProposta);
}

export function updateOptimisticQueryAndGlobalState<TData extends object>(
  queryClient: QueryClient,
  updateGlobalStateFn: (data: Partial<FormDataRegisterWithStep>) => void,
  queryKey: (string | number)[],
  dataToUpdate: TData,
  step: number,
) {
  // 1. Atualiza o estado global
  updateGlobalStateFn({
    ...dataToUpdate,
    step,
  });

  // 2. Atualiza o cache do React Query
  queryClient.setQueryData(queryKey, (oldData: any) => ({
    ...oldData,
    ...dataToUpdate,
  }));
}
