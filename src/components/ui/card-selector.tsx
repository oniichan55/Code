import { useState } from "react";
import { Plus, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useGetCards } from "@/features/Auth/hook/useGetCards";
import { useMutateCard } from "@/features/Auth/hook/useMutateCard";
import { SimpleAddCardModal } from "@/components/ui/simple-add-card-modal";
import type { Card as CardType } from "@/features/Auth/Model/CardModel";

interface CardSelectorProps {
  selectedCardId: string | null;
  onSelectCard: (cardId: string) => void;
}

export function CardSelector({ selectedCardId, onSelectCard }: CardSelectorProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const { data: cards, isLoading } = useGetCards();
  const { addCard } = useMutateCard();

  const handleAddCard = async (cardData: any) => {
    try {
      await addCard(cardData);
      setShowAddModal(false);
      // Nota: O hook useMutateCard deve atualizar a lista automaticamente
      // Se houver cartões após adicionar, selecionar o primeiro
      if (cards && cards.length > 0) {
        onSelectCard(cards[0].id.toString());
      }
    } catch (error) {
      console.error("Erro ao adicionar cartão:", error);
    }
  };

  if (isLoading || !cards) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-muted rounded w-1/4"></div>
            <div className="h-12 bg-muted rounded"></div>
            <div className="h-12 bg-muted rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Selecione o cartão de crédito
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {cards.length === 0 ? (
            <div className="text-center py-8">
              <CreditCard className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">Você ainda não possui cartões cadastrados</p>
              <Button onClick={() => setShowAddModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Adicionar primeiro cartão
              </Button>
            </div>
          ) : (
            <>
              <div className="grid gap-3">
                {cards.map((card: CardType) => (
                  <div
                    key={card.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                      selectedCardId === card.id.toString()
                        ? 'ring-2 ring-primary border-primary bg-primary/5'
                        : 'hover:border-muted-foreground/30'
                    }`}
                    onClick={() => onSelectCard(card.id.toString())}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{card.cardholderName}</p>
                        <p className="text-sm text-muted-foreground font-mono">
                          •••• •••• •••• {card.last4}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Vence em {card.expiryDate}
                        </p>
                      </div>
                      
                      {selectedCardId === card.id.toString() && (
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <Button
                variant="outline"
                className="w-full border-dashed"
                onClick={() => setShowAddModal(true)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Adicionar novo cartão
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {showAddModal && (
        <SimpleAddCardModal
          onClose={() => setShowAddModal(false)}
          onAddCard={handleAddCard}
        />
      )}
    </>
  );
}