import { RequestModel } from "./DefaultApi/RequestModel";

export type RegistrationBankModel = {
  amount: number;
  installment: number;
  pixKey: string;
  hasCreditLimit: boolean;
  birthdate: string;
  nationality: string;
  cpf: string;
  rg: string;
  street: string;
  zipCode: string;
  number: string;
  complement: string;
  district: string;
  city: string;
  state: string;
  cardNumber: string;
  cardName: string;
  cardExpiry: string;
  cardCvv: string;
  selfieCardPath: string;
  selfieCardBackPath: string;
  cardBackPath: string;
  cardFrontPath: string;
  docRgOrCnhPath: string;
  status: string;
} & Pick<RequestModel, "id" | "step">;
