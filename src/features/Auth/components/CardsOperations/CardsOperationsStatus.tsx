import { AlertCircle, CheckCircle2, Clock } from "lucide-react";

import { cn } from "@/lib/utils";

interface CardsOperationsStatusProps {
  status: string;
  textVisible?: boolean;
  className?: string;
  classNameText?: string;
}

export function CardsOperationsStatus({
  status,
  textVisible = false,
  className,
  classNameText,
}: CardsOperationsStatusProps) {
  return (
    <div
      className={cn(
        `mt-1 p-2 rounded-md ${
          status === "sucesso"
            ? "bg-emerald-900/30 text-emerald-400"
            : status === "pendente"
              ? "bg-amber-500/30 text-amber-400"
              : "bg-rose-900/30 text-red-400"
        }`,
        className,
      )}
    >
      {textVisible ? (
        <p className={cn("text-sm text-zinc-300", classNameText)}>{status[0].toUpperCase() + status.slice(1)}</p>
      ) : (
        <>
          {status === "sucesso" ? (
            <CheckCircle2 size={16} />
          ) : status === "pendente" ? (
            <Clock size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
        </>
      )}
    </div>
  );
}
