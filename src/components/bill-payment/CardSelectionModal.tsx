import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Calendar, CreditCard, Plus, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface Card {
  id: string;
  cardholderName: string;
  last4: string;
  expiryDate: string;
  brand: string;
}

interface CardSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  // 🔥 CORRIGIDO: Nome da prop corrigido
  onCardSelected: (cardId: string) => void;
  onAddNewCard: (cardData: any) => void;
  cards: Card[];
}

const addCardSchema = z.object({
  cardNumber: z.string().min(16, "Número do cartão inválido"),
  cardholderName: z.string().min(1, "Nome do portador é obrigatório"),
  expiryDate: z.string().min(5, "Data de validade inválida"),
  cvv: z.string().min(3, "CVV inválido"),
});

type AddCardFormValues = z.infer<typeof addCardSchema>;

export function CardSelectionModal({
  isOpen,
  onClose,
  onBack,
  onCardSelected,
  onAddNewCard,
  cards,
}: CardSelectionModalProps) {
  const [selectedCardId, setSelectedCardId] = useState<string>("");
  const [showAddCard, setShowAddCard] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddCardFormValues>({
    resolver: zodResolver(addCardSchema),
  });

  if (!isOpen) return null;

  const handleCardSelection = () => {
    if (selectedCardId) {
      onCardSelected(selectedCardId);
    }
  };

  const handleAddCard = (data: AddCardFormValues) => {
    const newCard: Card = {
      id: Date.now().toString(),
      cardholderName: data.cardholderName,
      last4: data.cardNumber.slice(-4),
      expiryDate: data.expiryDate,
      brand: "visa",
    };

    onAddNewCard(newCard);
    setSelectedCardId(newCard.id);
    setShowAddCard(false);
  };

  if (showAddCard) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center p-4 border-b">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddCard(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Adicionar Cartão</h2>
                <p className="text-sm text-gray-600">Cadastre um novo cartão</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-5 w-5" />
            </Button>
          </div>

          <form onSubmit={handleSubmit(handleAddCard)} className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Número do Cartão</label>
              <Input {...register("cardNumber")} placeholder="1234 5678 9012 3456" maxLength={19} />
              {errors.cardNumber && <p className="text-xs text-red-500 mt-1">{errors.cardNumber.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Portador</label>
              <Input {...register("cardholderName")} placeholder="João Silva" />
              {errors.cardholderName && <p className="text-xs text-red-500 mt-1">{errors.cardholderName.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Validade</label>
                <Input {...register("expiryDate")} placeholder="MM/AA" maxLength={5} />
                {errors.expiryDate && <p className="text-xs text-red-500 mt-1">{errors.expiryDate.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                <Input {...register("cvv")} placeholder="123" maxLength={4} />
                {errors.cvv && <p className="text-xs text-red-500 mt-1">{errors.cvv.message}</p>}
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setShowAddCard(false)} className="flex-1">
                Cancelar
              </Button>
              <Button type="submit" className="flex-1">
                Adicionar Cartão
              </Button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" onClick={onBack} className="text-gray-400 hover:text-gray-600">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Selecionar Cartão</h2>
              <p className="text-sm text-gray-600">Escolha o cartão para pagamento</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Cards List */}
        <div className="space-y-3 mb-6 p-4">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                selectedCardId === card.id
                  ? "border-blue-500 bg-blue-50 shadow-md"
                  : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
              }`}
              onClick={() => setSelectedCardId(card.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <CreditCard className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{card.cardholderName}</p>
                    <p className="text-sm text-gray-600">**** **** **** {card.last4}</p>
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <Calendar className="h-3 w-3" />
                      <span>{card.expiryDate}</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedCardId === card.id ? "border-blue-500 bg-blue-500" : "border-gray-300"
                  }`}
                >
                  {selectedCardId === card.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
              </div>
            </div>
          ))}

          {/* Add New Card Option */}
          <div
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all duration-200"
            onClick={() => setShowAddCard(true)}
          >
            <div className="flex items-center justify-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Plus className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-center">
                <p className="font-medium text-blue-600">Adicionar Novo Cartão</p>
                <p className="text-sm text-gray-600">Cadastrar outro cartão</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 p-4 border-t">
          <Button variant="outline" onClick={onBack} className="flex-1">
            Voltar
          </Button>
          <Button onClick={handleCardSelection} disabled={!selectedCardId} className="flex-1">
            Continuar
          </Button>
        </div>
      </div>
    </div>
  );
}
