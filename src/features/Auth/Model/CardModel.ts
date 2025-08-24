export interface Card {
  id: string;
  cardholderName: string;
  last4: string;
  expiryDate: string;
  createdAt: string;
}

export interface CardFormValues {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
}

export interface ApiCard {
  id: string | number; // Aceitar ambos os tipos
  cardholderName: string;
  last4: string; // Campo direto do backend
  expiryDate: string;
  createdAt?: string; // Campo do backend
}

export interface CardResponse {
  data: ApiCard | ApiCard[];
  message?: string;
}

export interface AddCardRequest {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
}

export interface DeleteCardRequest {
  cardId: string;
}
