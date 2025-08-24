import { AlertCircle, Calendar, CheckCircle, Download, Home, RefreshCw, XCircle } from "lucide-react";

import { Button } from "../ui/button";

interface PaymentResultProps {
  result: any;
  onClose: () => void;
  onNewPayment: () => void;
}

export function PaymentResult({ result, onClose, onNewPayment }: PaymentResultProps) {
  const isApproved = result?.status === "approved";
  const isDenied = result?.status === "denied";
  const isPending = result?.status === "pending";

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const downloadReceipt = () => {
    console.log("Downloading receipt...");
  };

  return (
    <div className="bg-white rounded-lg p-6 max-w-md mx-auto">
      {/* Status Icon */}
      <div className="text-center mb-6">
        {isApproved && (
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        )}

        {isDenied && (
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <XCircle className="h-8 w-8 text-red-600" />
          </div>
        )}

        {isPending && (
          <div className="mx-auto w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="h-8 w-8 text-yellow-600" />
          </div>
        )}

        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {isApproved && "Pagamento Aprovado!"}
          {isDenied && "Pagamento Negado"}
          {isPending && "Pagamento Pendente"}
        </h2>

        <p className="text-gray-600">
          {isApproved && "Seu boleto foi pago com sucesso"}
          {isDenied && "Não foi possível processar o pagamento"}
          {isPending && "Aguardando confirmação do pagamento"}
        </p>
      </div>

      {/* Payment Details */}
      <div className="space-y-4 mb-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Valor Total</span>
            <span className="font-bold text-lg text-gray-900">{formatCurrency(result?.amount || 0)}</span>
          </div>

          {result?.installments && (
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Parcelas</span>
              <span className="font-medium text-gray-900">
                {result.installments}x de {formatCurrency((result?.amount || 0) / result.installments)}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">ID da Transação</span>
            <span className="font-mono text-sm text-gray-900">{result?.transactionId || "N/A"}</span>
          </div>
        </div>
      </div>

      {/* Installment Schedule (only for approved payments) */}
      {isApproved && result.installmentPlans && result.installmentPlans.length > 0 && (
        <div className="mb-6 p-4 bg-white border border-gray-200 rounded-lg">
          <h3 className="font-medium text-gray-900 mb-4 flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            Cronograma de Parcelas
          </h3>

          <div className="space-y-2 max-h-40 overflow-y-auto">
            {result.installmentPlans.map((installment: any) => (
              <div
                key={installment.id}
                className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded text-sm"
              >
                <span className="text-gray-600">{installment.installmentNumber}ª parcela</span>
                <span className="font-medium text-gray-900">{formatCurrency(installment.amount)}</span>
                <span className="text-gray-600">{new Date(installment.dueDate).toLocaleDateString("pt-BR")}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3">
        {isApproved && (
          <Button
            onClick={downloadReceipt}
            variant="outline"
            className="w-full flex items-center justify-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Baixar Comprovante</span>
          </Button>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Button onClick={onNewPayment} variant="outline" className="flex items-center justify-center space-x-2">
            <RefreshCw className="h-4 w-4" />
            <span>Novo Pagamento</span>
          </Button>

          <Button onClick={onClose} className="flex items-center justify-center space-x-2">
            <Home className="h-4 w-4" />
            <span>Voltar ao Início</span>
          </Button>
        </div>
      </div>

      {/* Next Steps */}
      {isApproved && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">📋 Próximos Passos</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• As parcelas aparecerão na sua fatura do cartão</li>
            <li>• Você pode acompanhar o status no seu dashboard</li>
            <li>• Em caso de dúvidas, entre em contato conosco</li>
            <li>• Guarde este comprovante para seus registros</li>
          </ul>
        </div>
      )}

      {isDenied && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <h4 className="font-medium text-red-900 mb-2">❗ O que fazer agora?</h4>
          <ul className="text-sm text-red-700 space-y-1">
            <li>• Verifique se os dados do cartão estão corretos</li>
            <li>• Confirme se há limite disponível</li>
            <li>• Tente com outro cartão</li>
            <li>• Entre em contato conosco se o problema persistir</li>
          </ul>
        </div>
      )}
    </div>
  );
}
