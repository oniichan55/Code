import * as z from "zod";

export const confirmationInfoSchema = z.object({
  pixKey: z.string().min(1, "Chave PIX é obrigatória"),
  hasCreditLimit: z.boolean().refine((val) => val === true, {
    message: "Você deve confirmar que o limite informado está correto",
  }),
  loanAmount: z.string().min(1, "Valor do empréstimo é obrigatório"),
  selectedInstallment: z.string().min(1, "Selecione uma opção de parcelamento"),
});

export type ConfirmationInfoData = z.infer<typeof confirmationInfoSchema>;

export const defaultConfirmationInfoValues = {
  pixKey: "",
  hasCreditLimit: false,
  loanAmount: "",
  selectedInstallment: "",
};
