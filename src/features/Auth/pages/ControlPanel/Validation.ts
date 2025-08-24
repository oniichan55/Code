import { z } from "zod";

// Expressão regular para validar o formato MM/AA
const expiryDateRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;

export const cardFormSchema = z.object({
  cardholderName: z.string().min(3, "O nome no cartão deve ter pelo menos 3 caracteres."),

  cardNumber: z
    .string()
    .min(16, "O número do cartão deve ter pelo menos 14 dígitos.") // Validamos o tamanho com máscara (14 dígitos + 2 espaços)
    .max(19, "O número do cartão é muito longo."),

  expiryDate: z.string().regex(expiryDateRegex, "Data de validade inválida. Use o formato MM/AA."),

  cvv: z.string().min(3, "O CVV deve ter 3 ou 4 dígitos.").max(4, "O CVV deve ter 3 ou 4 dígitos."),
});
