import { z } from "zod";

export const resetPasswordSchema = z
  .object({
    oldPassword: z.string().min(6, { message: "A senha antiga deve ter pelo menos 6 caracteres." }),
    newPassword: z.string().min(6, { message: "A nova senha deve ter pelo menos 6 caracteres." }),
    confirmNewPassword: z.string().min(6, { message: "A confirmação de nova senha deve ter pelo menos 6 caracteres." }),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "As novas senhas não coincidem.",
    path: ["confirmNewPassword"], // Aponta o erro para o campo de confirmação
  });

// Definição do tipo para os dados do formulário
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export const defaultValuesResetPasswordForm: ResetPasswordFormValues = {
  oldPassword: "",
  newPassword: "",
  confirmNewPassword: "",
};
