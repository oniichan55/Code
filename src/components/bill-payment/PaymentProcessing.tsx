import { CheckCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface PaymentProcessingProps {
  selectedCard: any;
  onComplete: (result: any) => void;
  onBack: () => void;
  onClose: () => void;
}

export function PaymentProcessing({ selectedCard, onComplete, onBack, onClose }: PaymentProcessingProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { id: 1, label: "Validando boleto", description: "Verificando dados do boleto" },
    { id: 2, label: "Processando pagamento", description: "Enviando para operadora" },
    { id: 3, label: "Confirmando transação", description: "Aguardando confirmação" },
    { id: 4, label: "Pagamento concluído", description: "Transação aprovada" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            onComplete({
              status: "approved",
              transactionId: "TXN123456789",
              amount: 150.0,
              installments: 3,
              card: selectedCard,
            });
          }, 1000);
          return prev;
        }
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [onComplete, selectedCard]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <div className="text-center mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Processando Pagamento</h2>
          <p className="text-gray-600">Aguarde enquanto processamos sua transação</p>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            // 🔥 REMOVIDO: _isPending não é usado

            return (
              <div
                key={step.id}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                  isCompleted
                    ? "bg-green-50 border border-green-200"
                    : isCurrent
                      ? "bg-blue-50 border border-blue-200"
                      : "bg-gray-50 border border-gray-200"
                }`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    isCompleted ? "bg-green-500" : isCurrent ? "bg-blue-500" : "bg-gray-300"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="h-5 w-5 text-white" />
                  ) : isCurrent ? (
                    <Loader2 className="h-5 w-5 text-white animate-spin" />
                  ) : (
                    <span className="text-white text-sm font-medium">{step.id}</span>
                  )}
                </div>

                <div className="flex-1">
                  <h3
                    className={`font-medium ${
                      isCompleted ? "text-green-700" : isCurrent ? "text-blue-700" : "text-gray-500"
                    }`}
                  >
                    {step.label}
                  </h3>
                  <p
                    className={`text-sm ${
                      isCompleted ? "text-green-600" : isCurrent ? "text-blue-600" : "text-gray-400"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-4">Não feche esta janela durante o processamento</p>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={currentStep >= steps.length - 1}
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
