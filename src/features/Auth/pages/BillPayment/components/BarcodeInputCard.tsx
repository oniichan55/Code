import { Check, FileText, Loader2, Send, X } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface BarcodeInputCardProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  loading?: boolean;
  validationState?: "valid" | "invalid" | "validating" | null;
  errorMessage?: string;
}

export function BarcodeInputCard({
  value,
  onChange,
  onSubmit,
  disabled = false,
  loading = false,
  validationState = null,
  errorMessage,
}: BarcodeInputCardProps) {
  const [isFocused, setIsFocused] = useState(false);

  // Função para formatar a linha digitável
  const formatBarcode = (input: string) => {
    const numbers = input.replace(/\D/g, "");

    if (numbers.length <= 5) return numbers;
    if (numbers.length <= 10) return `${numbers.slice(0, 5)}.${numbers.slice(5)}`;
    if (numbers.length <= 15) return `${numbers.slice(0, 5)}.${numbers.slice(5, 10)} ${numbers.slice(10)}`;
    if (numbers.length <= 21)
      return `${numbers.slice(0, 5)}.${numbers.slice(5, 10)} ${numbers.slice(10, 15)}.${numbers.slice(15)}`;
    if (numbers.length <= 32)
      return `${numbers.slice(0, 5)}.${numbers.slice(5, 10)} ${numbers.slice(10, 15)}.${numbers.slice(15, 21)} ${numbers.slice(21)}`;

    return `${numbers.slice(0, 5)}.${numbers.slice(5, 10)} ${numbers.slice(10, 15)}.${numbers.slice(15, 21)} ${numbers.slice(21, 32)} ${numbers.slice(32)}`;
  };

  // Usar useMemo para calcular o valor formatado
  const maskedValue = useMemo(() => formatBarcode(value), [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    const numbersOnly = input.replace(/\D/g, "");
    onChange(numbersOnly);
  };

  const isValid = value.length >= 44 && validationState !== "invalid";
  const showValidation = value.length > 0;

  const getValidationIcon = () => {
    if (validationState === "validating") return <Loader2 className="h-4 w-4 animate-spin" />;
    if (validationState === "valid") return <Check className="h-4 w-4 text-green-600" />;
    if (validationState === "invalid") return <X className="h-4 w-4 text-red-600" />;
    return null;
  };

  const getInputStyles = () => {
    if (validationState === "valid") return "border-green-500/50 focus:border-green-500 focus:ring-green-500/20";
    if (validationState === "invalid") return "border-red-500/50 focus:border-red-500 focus:ring-red-500/20";
    if (isFocused) return "border-primary focus:ring-primary/20";
    return "";
  };

  return (
    <Card className="bg-gradient-card border-0 shadow-card">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-lg">
          <div className="p-2 rounded-lg bg-accent/10">
            <FileText className="h-5 w-5 text-accent" />
          </div>
          Digitar Código
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="barcode" className="text-sm font-medium">
              Linha digitável do boleto
            </Label>
            {showValidation && (
              <div className="flex items-center gap-1">
                {getValidationIcon()}
                <span
                  className={cn(
                    "text-xs font-medium",
                    validationState === "valid" && "text-green-600",
                    validationState === "invalid" && "text-red-600",
                    validationState === "validating" && "text-muted-foreground",
                  )}
                >
                  {validationState === "valid" && "Válido"}
                  {validationState === "invalid" && "Inválido"}
                  {validationState === "validating" && "Validando..."}
                </span>
              </div>
            )}
          </div>

          <div className="relative">
            <Input
              id="barcode"
              placeholder="00000.00000 00000.000000 00000.000000 0 00000000000000"
              value={maskedValue}
              onChange={handleInputChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className={cn(
                "font-mono text-sm transition-all duration-300 pr-10",
                "focus:ring-2 focus:border-primary",
                "placeholder:text-muted-foreground/60",
                getInputStyles(),
              )}
              disabled={disabled || loading}
              maxLength={54} // Tamanho máximo formatado
              aria-describedby={errorMessage ? "barcode-error" : undefined}
            />

            {/* Indicador visual no input */}
            {showValidation && <div className="absolute right-3 top-1/2 -translate-y-1/2">{getValidationIcon()}</div>}
          </div>

          {/* Mensagem de erro */}
          {errorMessage && (
            <p id="barcode-error" className="text-xs text-red-600 flex items-center gap-1">
              <X className="h-3 w-3" />
              {errorMessage}
            </p>
          )}

          {/* Contador de caracteres */}
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>{value.length}/44 dígitos</span>
            <span className={cn("transition-colors", value.length >= 44 ? "text-green-600" : "text-muted-foreground")}>
              {value.length >= 44 ? "Completo" : "Incompleto"}
            </span>
          </div>
        </div>

        <Button
          onClick={onSubmit}
          disabled={!isValid || disabled || loading}
          size="lg"
          variant="outline"
          className={cn(
            "w-full transition-all duration-300 font-semibold",
            "hover:bg-primary hover:text-primary-foreground hover:border-primary",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            isValid && !disabled && "border-primary/30 text-primary hover:scale-[1.02]",
          )}
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              Processando...
            </>
          ) : (
            <>
              <Send className="h-5 w-5 mr-2" />
              Processar Boleto
            </>
          )}
        </Button>

        {/* Botão de teste para desenvolvimento */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            const testCode = "34191790010104351004791020150008291070026000";
            onChange(testCode);
          }}
          disabled={disabled || loading}
          className="w-full text-xs"
        >
          🧪 Preencher com código de teste
        </Button>
      </CardContent>
    </Card>
  );
}
