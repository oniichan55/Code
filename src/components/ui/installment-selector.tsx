import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formats";

export interface InstallmentOption {
  installments: number;
  installmentAmount: number;
  totalAmount: number;
  interestRate: number;
  firstDueDate: string;
}

interface InstallmentSelectorProps {
  options: InstallmentOption[];
  selectedInstallments: number | null;
  onSelect: (option: InstallmentOption) => void;
}

export function InstallmentSelector({ options, selectedInstallments, onSelect }: InstallmentSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold">Escolha a forma de pagamento</h3>
      
      <div className="grid gap-3">
        {options.map((option) => {
          const isSelected = selectedInstallments === option.installments;
          const hasInterest = option.interestRate > 0;
          
          return (
            <Card 
              key={option.installments}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected ? 'ring-2 ring-primary border-primary' : 'hover:border-muted-foreground/30'
              }`}
              onClick={() => onSelect(option)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-lg">
                        {option.installments}x de {formatCurrency(option.installmentAmount)}
                      </span>
                      {hasInterest && (
                        <Badge variant="secondary" className="text-xs">
                          +{option.interestRate.toFixed(1)}%
                        </Badge>
                      )}
                      {!hasInterest && option.installments === 1 && (
                        <Badge variant="outline" className="text-xs text-green-600">
                          Sem juros
                        </Badge>
                      )}
                    </div>
                    
                    <div className="text-sm text-muted-foreground mt-1">
                      {option.installments > 1 && (
                        <>
                          Total: {formatCurrency(option.totalAmount)}
                          {hasInterest && (
                            <span className="ml-2">
                              (economia de {formatCurrency(option.totalAmount - option.installmentAmount * option.installments)} em juros)
                            </span>
                          )}
                        </>
                      )}
                      
                      <div className="mt-1">
                        Primeira parcela: {new Date(option.firstDueDate).toLocaleDateString('pt-BR')}
                      </div>
                    </div>
                  </div>
                  
                  {isSelected && (
                    <div className="ml-4">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}