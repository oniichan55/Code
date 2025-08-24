import { cn } from "@/lib/utils";

interface CardsOperationsTextProps {
  textTitle: string;
  textValue: string | number;
  className?: string;
  classNameValue?: string;
}

export function CardsOperationsText({ textTitle, textValue, className, classNameValue }: CardsOperationsTextProps) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      {textTitle} <span className={cn("text-foreground", classNameValue)}>{textValue}</span>
    </p>
  );
}
