import { formatCurrency } from "@/lib/formats";
import { cn } from "@/lib/utils";

interface CardsOperationsAmountProps {
  amount: number;
  className?: string;
}

export function CardsOperationsAmount({ amount, className }: CardsOperationsAmountProps) {
  return <h3 className={cn("font-medium text-[15px]", className)}>{formatCurrency(amount)}</h3>;
}
