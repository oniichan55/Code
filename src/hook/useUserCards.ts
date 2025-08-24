import axios from "axios";
import { useEffect, useState } from "react";

import { Card } from "@/types/billPayment";

export function useUserCards() {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCards() {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get<{ success: boolean; data: Card[] }>("/api/cards", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("jwt_token")}`,
          },
        });
        setCards(data.data || []);
      } catch (err: any) {
        setError(err?.response?.data?.error?.message || "Erro ao buscar cartões");
      } finally {
        setLoading(false);
      }
    }
    fetchCards();
  }, []);

  return { cards, loading, error };
}
