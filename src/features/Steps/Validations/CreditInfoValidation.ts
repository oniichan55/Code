import * as z from "zod";

export const creditInfoSchema = z.object({
  cardNumber: z.string().min(16, "Número do cartão deve ter pelo menos 16 dígitos"),
  cardHolderName: z.string().min(1, "Nome impresso no cartão é obrigatório"),
  expirationDate: z
    .string()
    .min(5, "Data de validade é obrigatória")
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Formato de data inválido (MM/AA)"),
  cvv: z.string().min(3, "CVV deve ter pelo menos 3 dígitos").max(4, "CVV deve ter no máximo 4 dígitos"),
});

export type CreditInfoData = z.infer<typeof creditInfoSchema>;

export const defaultCreditInfoValues = {
  cardNumber: "",
  cardHolderName: "",
  expirationDate: "",
  cvv: "",
};
