import { z } from "zod";

export const schemaValidationResetPassword = z.object({
  email: z
    .string()
    .email({ message: "Endereço de e -mail inválido" })
    .min(3, "O e -mail deve ter pelo menos 3 caracteres"),
});

export const defaultValuesFormDataResetPassword = {
  email: "",
};

export type FormDataResetPassword = z.infer<typeof schemaValidationResetPassword>;
