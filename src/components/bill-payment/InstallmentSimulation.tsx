// src/components/bill-payment/InstallmentSimulation.tsx
import { ArrowLeft, Calculator, Calendar, CreditCard, Percent, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { InstallmentOption } from "@/types/billPayment";
import { calculateInstallmentOptions } from "@/utils/calculations";
import { formatCurrency } from "@/utils/formatters";

interface InstallmentSimulationProps {
  originalAmount: number;
  barcode: string;
  onSelectOption: (option: InstallmentOption) => void;
  onBack?: () => void;
  onClose?: () => void;
}

export function InstallmentSimulation({
  originalAmount,
  barcode,
  onSelectOption,
  onBack,
  onClose,
}: InstallmentSimulationProps) {
  const [selectedOption, setSelectedOption] = useState<InstallmentOption | null>(null);
  const [options, setOptions] = useState<InstallmentOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular carregamento das opções
    setIsLoading(true);

    setTimeout(() => {
      const calculatedOptions = calculateInstallmentOptions(originalAmount);
      setOptions(calculatedOptions);
      setIsLoading(false);
    }, 1000);
  }, [originalAmount]);

  const handleOptionSelect = (option: InstallmentOption) => {
    setSelectedOption(option);
  };

  const handleConfirm = () => {
    if (selectedOption) {
      onSelectOption(selectedOption);
    }
  };

  const getBestOption = () => {
    if (options.length === 0) return null;

    // Melhor opção = menor total ou à vista se houver desconto
    return options.reduce((best, current) => (current.totalAmount < best.totalAmount ? current : best));
  };

  const getWorstOption = () => {
    if (options.length === 0) return null;

    return options.reduce((worst, current) => (current.totalAmount > worst.totalAmount ? current : worst));
  };

  const calculateSavings = (option: InstallmentOption) => {
    const worstOption = getWorstOption();
    if (!worstOption) return { amount: 0, percentage: 0 };

    const savings = worstOption.totalAmount - option.totalAmount;
    const percentage = (savings / worstOption.totalAmount) * 100;

    return {
      amount: Math.max(0, savings),
      percentage: Math.max(0, percentage),
    };
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Calculando opções...</h2>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="space-y-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-16 bg-muted rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-h-[90vh] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onBack && (
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Calculator className="h-5 w-5 text-primary" />
              Opções de Parcelamento
            </h2>
            <p className="text-sm text-muted-foreground">Valor original: {formatCurrency(originalAmount)}</p>
          </div>
        </div>

        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Resumo do boleto */}
      <Card className="bg-muted/30 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Código de barras</p>
              <p className="text-sm text-muted-foreground font-mono">
                {barcode.replace(
                  /(\d{5})(\d{5})(\d{5})(\d{6})(\d{5})(\d{6})(\d{1})(\d{14})/,
                  "$1.$2 $3.$4 $5.$6 $7 $8",
                )}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Opções de parcelamento */}
      <div className="space-y-3">
        <h3 className="font-medium text-lg">Escolha a forma de pagamento:</h3>

        <div className="grid gap-3">
          {options.map((option) => {
            const savings = calculateSavings(option);
            const isSelected = selectedOption?.installments === option.installments;
            const isBestOption = getBestOption()?.installments === option.installments;

            return (
              <Card
                key={option.installments}
                className={cn(
                  "cursor-pointer transition-all duration-200 hover:shadow-md",
                  isSelected && "ring-2 ring-primary border-primary",
                  isBestOption && "bg-green-50/50 border-green-200",
                )}
                onClick={() => handleOptionSelect(option)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-lg">
                          {option.installments === 1 ? "À vista" : `${option.installments}x`}
                        </span>

                        {isBestOption && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                            Melhor opção
                          </span>
                        )}

                        {option.installments === 1 && (
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                            Sem juros
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <CreditCard className="h-4 w-4" />
                          {formatCurrency(option.installmentAmount)}
                          {option.installments > 1 && " por mês"}
                        </span>

                        {option.installments > 1 && (
                          <span className="flex items-center gap-1">
                            <Percent className="h-4 w-4" />
                            {option.interestRate.toFixed(1)}% a.m.
                          </span>
                        )}

                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          1ª parcela: {new Date(option.firstDueDate).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold text-lg">{formatCurrency(option.totalAmount)}</p>

                      {option.installments > 1 && <p className="text-sm text-muted-foreground">Total final</p>}

                      {savings.amount > 0 && (
                        <p className="text-xs text-green-600 font-medium">Economia: {formatCurrency(savings.amount)}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Botão de confirmação */}
      <div className="flex gap-3 pt-4 border-t">
        <Button onClick={handleConfirm} disabled={!selectedOption} className="flex-1" size="lg">
          Continuar com {selectedOption?.installments === 1 ? "pagamento à vista" : `${selectedOption?.installments}x`}
        </Button>
      </div>

      {/* Informações adicionais */}
      <div className="text-xs text-muted-foreground space-y-1 pt-2 border-t">
        <p>• Valores sujeitos à aprovação do cartão de crédito</p>
        <p>• Taxas de juros podem variar conforme análise de crédito</p>
        <p>• Primeira parcela será debitada no próximo fechamento</p>
      </div>
    </div>
  );
}
