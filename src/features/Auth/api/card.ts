import { api } from "@/lib/axios";

import { AddCardRequest, ApiCard, CardResponse, DeleteCardRequest } from "../Model/CardModel";

export const getCards = async (): Promise<CardResponse> => {
  console.log("🌐 Fazendo GET /api/cards");
  const response = await api.get("/api/cards");
  console.log("📡 Resposta raw da API:", response.data);
  return response.data;
};

export const addCard = async (cardData: AddCardRequest): Promise<{ message: string }> => {
  console.log("🌐 Fazendo POST /api/cards com dados:", cardData);
  const response = await api.post("/api/cards", cardData);
  console.log("📡 Resposta do addCard:", response.data);
  return response.data;
};

export const deleteCard = async (request: DeleteCardRequest): Promise<{ message: string }> => {
  console.log("🌐 Fazendo DELETE /api/cards/" + request.cardId);
  const response = await api.delete(`/api/cards/${request.cardId}`);
  console.log("📡 Resposta do deleteCard:", response.data);
  return response.data;
};

// Export types for backwards compatibility
export type { ApiCard, CardResponse };
