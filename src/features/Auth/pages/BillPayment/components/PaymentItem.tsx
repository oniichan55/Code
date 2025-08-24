import { Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PaymentItemProps {
  id?: string | number;
  amount: number;
  installments: number;
  date: string;
  status: "APPROVED" | "PENDING" | "DENIED" | "PROCESSING";
  paymentMethod?: string;
  onView?: () => void;
  onDownload?: () => void;
  onCopy?: () => void;
  dueDate?: string;
  description?: string;
}

const statusConfig = {
  APPROVED: {
    text: "Aprovado",
    className: "text-green-600 bg-green-100 border-green-200",
    dotClassName: "bg-green-500 shadow-green-500/50",
  },
  PENDING: {
    text: "Pendente",
    className: "text-yellow-600 bg-yellow-100 border-yellow-200",
    dotClassName: "bg-yellow-500 shadow-yellow-500/50",
  },
  DENIED: {
    text: "Negado",
    className: "text-red-600 bg-red-100 border-red-200",
    dotClassName: "bg-red-500 shadow-red-500/50",
  },
  PROCESSING: {
    text: "Processando",
    className: "text-blue-600 bg-blue-100 border-blue-200",
    dotClassName: "bg-blue-500 shadow-blue-500/50 animate-pulse",
  },
};

export function PaymentItem({
  id,
  amount,
  installments,
  date,
  status,
  paymentMethod = "Cartão de Crédito",
  onView,
  onDownload,
  onCopy,
  dueDate,
  description,
}: PaymentItemProps) {
  const config = statusConfig[status];
  const formattedAmount = amount.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  const installmentValue = (amount / installments).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div className="group flex items-center justify-between p-4 border border-border/50 rounded-xl hover:bg-muted/30 transition-all duration-300 hover:shadow-card hover:-translate-y-0.5 relative overflow-hidden">
      {/* Indicador de status animado */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-current to-transparent opacity-20" />

      <div className="flex items-center gap-4 flex-1">
        {/* Status dot com animação */}
        <div
          className={cn(
            "w-3 h-3 rounded-full transition-all duration-300 shadow-lg",
            config.dotClassName,
            "group-hover:scale-125",
          )}
        ></div>

        <div className="space-y-2 flex-1">
          {/* Linha principal */}
          <div className="flex items-center gap-3">
            <p className="font-semibold text-foreground text-lg">{formattedAmount}</p>
            {id && (
              <span className="text-xs text-muted-foreground font-mono bg-muted/50 px-2 py-1 rounded">
                #{String(id).padStart(4, "0")}
              </span>
            )}
          </div>

          {/* Informações do parcelamento */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium">
              {installments}x de {installmentValue}
            </span>
            <span>•</span>
            <span>{paymentMethod}</span>
            <span>•</span>
            <span>{date}</span>
          </div>

          {/* Descrição adicional */}
          {description && <p className="text-xs text-muted-foreground/80 line-clamp-1">{description}</p>}

          {/* Data de vencimento */}
          {dueDate && status === "PENDING" && (
            <p className="text-xs text-yellow-600 font-medium">Vence em: {dueDate}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Badge de status simples */}
        <span
          className={cn(
            "text-sm font-medium px-3 py-1 rounded-full border transition-all duration-300",
            "group-hover:scale-105",
            config.className,
          )}
        >
          {config.text}
        </span>

        {/* Botão de ações simples */}
        {(onView || onDownload || onCopy) && (
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={onView}
            aria-label="Ver detalhes"
          >
            <Eye className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
