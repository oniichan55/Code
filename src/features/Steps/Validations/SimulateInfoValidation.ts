import * as z from "zod";

export const simulateInfoSchema = z.object({
  loanAmount: z
    .string()
    .min(1, "Valor do empréstimo é obrigatório")
    .max(1000000000, "Valor máximo de empréstimo é de R$ 1.000.000.000,00"),
  selectedInstallment: z.string().min(1, "Selecione uma opção de parcelamento"),
});

export type SimulateInfoData = z.infer<typeof simulateInfoSchema>;

export const defaultSimulateInfoValues = {
  loanAmount: "",
  selectedInstallment: "",
};
