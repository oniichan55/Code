import { z } from "zod";

export const schemaValidationOrder = z.object({
  loanAmount: z.string().min(1, "Valor do empréstimo é obrigatório"),
  selectedInstallment: z.string().min(1, "Selecione uma opção de parcelamento"),
});

export type SchemaValidationOrderData = z.infer<typeof schemaValidationOrder>;

export const defaultOrderValues = {
  loanAmount: "",
  selectedInstallment: "",
};
