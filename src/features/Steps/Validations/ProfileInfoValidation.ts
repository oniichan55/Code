import * as z from "zod";

export const profileInfoSchema = z.object({
  fullName: z.string().min(3, "Nome completo deve ter pelo menos 3 caracteres"),
  email: z
    .string()
    .email({ message: "Endereço de e-mail inválido" })
    .min(3, "O e-mail deve ter pelo menos 3 caracteres"),
  phone: z.string(),
  loanAmount: z.string().min(1, "Valor do empréstimo é obrigatório"),
});

export type ProfileInfoData = z.infer<typeof profileInfoSchema>;

export const defaultProfileInfoValues = {
  fullName: "",
  email: "",
  phone: "",
  loanAmount: "",
};
