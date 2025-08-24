import { useQuery } from "@tanstack/react-query";

import { ApiCard, CardResponse, getCards } from "../api/card";
import { Card as ModelCard } from "../Model/CardModel";

export const useGetCards = () => {
  return useQuery<ModelCard[], Error>({
    queryKey: ["cards"],
    queryFn: async () => {
      console.log("🔍 Fazendo requisição para buscar cartões...");
      const response: CardResponse = await getCards();
      console.log("📦 Resposta da API:", response);

      const apiCards: ApiCard[] = Array.isArray(response.data) ? response.data : [response.data];
      console.log("🃏 Cards da API:", apiCards);

      const mappedCards = apiCards.map((c) => ({
        id: String(c.id), // Converter para string
        cardholderName: c.cardholderName,
        last4: c.last4, // Usar o campo last4 direto da API
        expiryDate: c.expiryDate,
        createdAt: c.createdAt || new Date().toISOString(), // Usar o createdAt da API ou gerar
      }));

      console.log("✅ Cards mapeados:", mappedCards);
      return mappedCards;
    },
  });
};
