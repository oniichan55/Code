// src/features/Auth/pages/BillPayment/components/BoletoDetailsModal.tsx
import { AlertCircle, Building2, Calendar, CreditCard, DollarSign, Info } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatDate } from "@/utils/boletoParser";

import { useGetCards } from "../../../hook/useGetCards";

interface BoletoData {
  barcode: string;
  amount: number;
  dueDate: Date | null;
  bankCode: string;
  documentNumber: string;
  recipientName?: string;
  isValid: boolean;
  errors: string[];
}

interface Card {
  id: string;
  cardholderName: string;
  last4: string;
  expiryDate: string;
  createdAt: string;
}

interface BoletoDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  boletoData: BoletoData | null;
  onConfirmPayment: (cardId: string, installments: number) => void;
}

export function BoletoDetailsModal({ isOpen, onClose, boletoData, onConfirmPayment }: BoletoDetailsModalProps) {
  const [selectedCard, setSelectedCard] = useState<string>("");
  const [selectedInstallments, setSelectedInstallments] = useState<number>(1);
  const { data: cardsData, isLoading: cardsLoading } = useGetCards();

  const cards: Card[] = Array.isArray(cardsData) ? cardsData : cardsData ? [cardsData] : [];

  const getCardBrand = (last4: string) => {
    const firstDigit = last4.charAt(0);
    if (firstDigit === "4") return { brand: "Visa", color: "from-blue-600 to-blue-800" };
    if (["5"].includes(firstDigit)) return { brand: "Mastercard", color: "from-red-500 to-orange-600" };
    return { brand: "Cartão", color: "from-gray-600 to-gray-800" };
  };

  const getInstallmentOptions = (amount: number) => {
    const options = [];
    const maxInstallments = Math.min(12, Math.floor(amount / 10)); // Mínimo R$ 10 por parcela

    for (let i = 1; i <= maxInstallments; i++) {
      const installmentValue = amount / i;
      options.push({
        value: i,
        label: `${i}x de ${formatCurrency(installmentValue)}`,
        total: formatCurrency(amount),
      });
    }

    return options;
  };

  const handleConfirm = () => {
    if (selectedCard && boletoData) {
      onConfirmPayment(selectedCard, selectedInstallments);
      onClose();
    }
  };

  const isFormValid = selectedCard && selectedInstallments > 0;

  if (!boletoData) return null;

  const installmentOptions = getInstallmentOptions(boletoData.amount);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-blue-600" />
            Detalhes do Boleto Detectado
          </DialogTitle>
          <DialogDescription>
            Confirme os dados do boleto e escolha o cartão para o pagamento parcelado.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Dados do Boleto */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                Informações do Boleto
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <span className="font-medium">Valor:</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(boletoData.amount)}</p>
                </div>

                {boletoData.dueDate && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-blue-500" />
                      <span className="font-medium">Vencimento:</span>
                    </div>
                    <p className="text-lg">{formatDate(boletoData.dueDate)}</p>
                  </div>
                )}
              </div>

              {boletoData.recipientName && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">Banco:</span>
                  </div>
                  <p>{boletoData.recipientName}</p>
                </div>
              )}

              <div className="space-y-2">
                <span className="font-medium">Código de Barras:</span>
                <p className="font-mono text-sm bg-gray-100 p-2 rounded break-all">{boletoData.barcode}</p>
              </div>

              {boletoData.errors.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-amber-800">
                    <AlertCircle className="h-4 w-4" />
                    <span className="font-medium">Avisos:</span>
                  </div>
                  <ul className="mt-1 text-sm text-amber-700">
                    {boletoData.errors.map((error) => (
                      <li key={error}>• {error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          <Separator />

          {/* Seleção de Cartão */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-blue-600" />
                Escolha o Cartão
              </CardTitle>
            </CardHeader>
            <CardContent>
              {cardsLoading ? (
                <div className="text-center py-4">
                  <p>Carregando cartões...</p>
                </div>
              ) : cards.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted-foreground">Nenhum cartão cadastrado</p>
                  <Button variant="outline" className="mt-2" onClick={onClose}>
                    Cadastrar Cartão
                  </Button>
                </div>
              ) : (
                <RadioGroup value={selectedCard} onValueChange={setSelectedCard} className="space-y-3">
                  {cards.map((card) => {
                    const { brand, color } = getCardBrand(card.last4);
                    return (
                      <div key={card.id} className="relative">
                        <RadioGroupItem value={card.id} id={card.id} className="peer sr-only" />
                        <label
                          htmlFor={card.id}
                          className="flex items-center space-x-3 rounded-lg border border-gray-200 p-4 cursor-pointer hover:bg-gray-50 peer-checked:border-blue-500 peer-checked:bg-blue-50 transition-all"
                        >
                          <div
                            className={`w-12 h-8 bg-gradient-to-r ${color} rounded-md flex items-center justify-center`}
                          >
                            <span className="text-white text-xs font-bold">{brand}</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{card.cardholderName}</p>
                            <p className="text-sm text-gray-500">**** {card.last4}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500">Válido até</p>
                            <p className="text-sm font-medium">{card.expiryDate}</p>
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </RadioGroup>
              )}
            </CardContent>
          </Card>

          {/* Parcelamento */}
          {selectedCard && installmentOptions.length > 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Opções de Parcelamento</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={selectedInstallments.toString()}
                  onValueChange={(value) => setSelectedInstallments(parseInt(value))}
                  className="space-y-2"
                >
                  {installmentOptions.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.value.toString()} id={`inst-${option.value}`} />
                      <label htmlFor={`inst-${option.value}`} className="flex-1 cursor-pointer">
                        <span className="font-medium">{option.label}</span>
                        {option.value === 1 ? (
                          <span className="text-green-600 ml-2">(à vista)</span>
                        ) : (
                          <span className="text-gray-500 ml-2">Total: {option.total}</span>
                        )}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleConfirm} disabled={!isFormValid} className="bg-blue-600 hover:bg-blue-700">
            Confirmar Pagamento
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
