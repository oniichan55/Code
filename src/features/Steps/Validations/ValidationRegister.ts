import * as z from "zod";

const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
const rgRegex = /^\d{1,2}\.\d{3}\.\d{3}-[0-9A-Z]$/;

export const formSchema = z.object({
  address: z.string().optional(),
  availableLimit: z.string().optional(),
  cardHolderName: z.string().optional(),
  cardFront: z.string().optional(),
  cardBack: z.string().optional(),
  cardNumber: z.string().optional(),
  city: z.string().optional(),
  complement: z.string().optional(),
  hasCreditLimit: z.boolean(),
  country: z.string().optional(),
  dockRgOrCnh: z.string().optional(),
  cpf: z.string().regex(cpfRegex, "Formato CPF inválido"),
  cvv: z.string().optional(),
  dateOfBirth: z.string().min(1, "Data de nascimento é obrigatória"),
  district: z.string().optional(),
  email: z
    .string()
    .email({ message: "Endereço de e -mail inválido" })
    .min(3, "O e -mail deve ter pelo menos 3 caracteres"),
  expirationDate: z.string().optional(),
  fullName: z.string().min(3, "Nome completo deve ter pelo menos 3 caracteres"),
  houseNumber: z.string().optional(),
  loanAmount: z.string().optional(),
  nationality: z.string().min(1, "Nacionalidade é obrigatória"),
  phone: z.string().optional(),
  pixKey: z.string().optional(),
  rg: z.string().regex(rgRegex, "Formato RG inválido"),
  selectedInstallment: z.string().optional(),
  selfieCardBack: z.string().optional(),
  selfieCard: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
});

export type FormDataRegister = z.infer<typeof formSchema>;

export const defaultValuesFormDataRegister = {
  address: "",
  availableLimit: "",
  cardHolderName: "",
  cardBack: "",
  cardFront: "",
  cardNumber: "",
  complement: "",
  hasCreditLimit: false,
  country: "",
  dockRgOrCnh: "",
  cpf: "",
  cvv: "",
  dateOfBirth: "",
  district: "",
  city: "",
  email: "",
  expirationDate: "",
  fullName: "",
  houseNumber: "",
  selfieCardBack: "",
  selfieCard: "",
  loanAmount: "",
  nationality: "",
  phone: "",
  pixKey: "",
  rg: "",
  selectedInstallment: "",
  state: "",
  zipCode: "",
};
