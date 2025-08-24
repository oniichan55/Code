import { PlusCircle, Trash2 } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card as CardUI, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { useGetCards } from "../../hook/useGetCards";
// 🔥 CORREÇÃO: Usar o tipo Card do Model consistentemente
import { Card } from "../../Model/CardModel";
import { AddCardModal } from "./AddCardModal";
import { DeleteCardDialog } from "./DeleteCardDialog";

export default function CardsPanel() {
  const { data: cardsData, isLoading } = useGetCards();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cardToDelete, setCardToDelete] = useState<Card | null>(null);

  // Garante que 'cards' seja sempre um array para evitar erros de 'map'
  const cards: Card[] = Array.isArray(cardsData) ? cardsData : cardsData ? [cardsData] : [];

  const getCardBrand = (last4: string) => {
    // 🔥 CORREÇÃO: A lógica deve se basear nos últimos 4 dígitos ou um número completo se disponível
    const firstDigit = last4.charAt(0);
    if (firstDigit === "4") return { brand: "Visa", color: "from-blue-600 to-blue-800" };
    if (["51", "52", "53", "54", "55"].includes(last4.substring(0, 2)))
      return { brand: "Mastercard", color: "from-red-500 to-orange-600" };
    return { brand: "Cartão", color: "from-gray-600 to-gray-800" };
  };

  const formatExpiryDate = (date: string) => {
    if (!date) return "N/A";
    if (date.includes("/")) return date;
    if (date.length === 4) return `${date.substring(0, 2)}/${date.substring(2)}`;
    return date;
  };

  const isCardExpired = (expiryDate: string) => {
    const [month, year] = expiryDate.split("/");
    if (!month || !year) return false;
    const expiry = new Date(2000 + parseInt(year), parseInt(month));
    return expiry < new Date();
  };

  const getCardStatus = (card: Card) => {
    const expired = isCardExpired(formatExpiryDate(card.expiryDate));
    return expired
      ? { status: "Expirado", variant: "destructive" as const }
      : { status: "Ativo", variant: "default" as const };
  };

  const renderCard = (card: Card) => {
    // 🔥 CORREÇÃO: Usar as propriedades corretas do tipo Card (last4, cardholderName)
    const { brand, color } = getCardBrand(card.last4);
    const formattedExpiry = formatExpiryDate(card.expiryDate);
    const { status, variant } = getCardStatus(card);

    return (
      <CardUI key={card.id} className="h-64 bg-white dark:bg-gray-800 border hover:shadow-lg transition-all group">
        <CardContent className="relative p-6 h-full flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center space-x-2">
              <div className={`h-8 w-12 bg-gradient-to-r ${color} rounded-md`} />
              <span className="font-medium">{brand}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={variant}>{status}</Badge>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 opacity-0 group-hover:opacity-100"
                onClick={() => setCardToDelete(card)}
              >
                <Trash2 className="h-3 w-3 text-red-500" />
              </Button>
            </div>
          </div>
          <div className="mb-4">
            <div className="text-xl font-mono font-bold tracking-wider">•••• •••• •••• {card.last4}</div>
          </div>
          <div className="flex justify-between mt-auto text-sm">
            <div>
              <p className="text-xs uppercase text-gray-500">Titular</p>
              <p className="font-semibold truncate">{card.cardholderName}</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase text-gray-500">Validade</p>
              <p className="font-semibold">{formattedExpiry}</p>
            </div>
          </div>
        </CardContent>
      </CardUI>
    );
  };

  // ... (restante do código para skeletons, botão de adicionar, etc.)
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Meus Cartões</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading && Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-64" />)}
        {!isLoading && cards.map(renderCard)}
        {!isLoading && (
          <CardUI
            className="h-64 border-2 border-dashed flex items-center justify-center cursor-pointer hover:border-blue-500"
            onClick={() => setIsModalOpen(true)}
          >
            <div className="text-center">
              <PlusCircle className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium">Adicionar Cartão</h3>
            </div>
          </CardUI>
        )}
      </div>
      <AddCardModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      {/* 🔥 CORREÇÃO: Passar a prop 'card' corretamente */}
      <DeleteCardDialog card={cardToDelete} onClose={() => setCardToDelete(null)} />
    </div>
  );
}
