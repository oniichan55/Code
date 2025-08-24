import * as z from "zod";

export const formSchema = z.object({
  email: z
    .string()
    .email({ message: "Endereço de e -mail inválido" })
    .min(3, "O e -mail deve ter pelo menos 3 caracteres"),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres"),
});

export type FormDataLogin = z.infer<typeof formSchema>;

export const defaultValuesFormDataLogin = { email: "", password: "" };
