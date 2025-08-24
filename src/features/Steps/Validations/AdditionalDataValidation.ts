import * as z from "zod";

const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

export const additionalDataSchema = z.object({
  dateOfBirth: z.string().min(1, "Data de nascimento é obrigatória"),
  nationality: z.string().optional(),
  cpf: z
    .string()
    .regex(cpfRegex, "Formato CPF inválido")
    .transform((value) => value.replace(/\./g, "").replace(/-/g, "")),
  rg: z.string().min(1, "RG é obrigatório"),
});

export type AdditionalDataInfo = z.infer<typeof additionalDataSchema>;

export const defaultAdditionalDataValues = {
  dateOfBirth: "",
  nationality: "",
  cpf: "",
  rg: "",
};
