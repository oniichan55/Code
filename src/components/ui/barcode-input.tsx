import { useState } from "react";
import { ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BarcodeInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onScanClick?: () => void;
  loading?: boolean;
}

export function BarcodeInput({ value, onChange, onSubmit, onScanClick, loading }: BarcodeInputProps) {
  const [error, setError] = useState<string>("");

  const formatBarcode = (input: string) => {
    // Remove todos os caracteres não numéricos
    const numbers = input.replace(/\D/g, "");
    
    // Aplica a máscara de código de barras
    if (numbers.length <= 5) return numbers;
    if (numbers.length <= 10) return `${numbers.slice(0, 5)}.${numbers.slice(5)}`;
    if (numbers.length <= 15) return `${numbers.slice(0, 5)}.${numbers.slice(5, 10)} ${numbers.slice(10)}`;
    if (numbers.length <= 21) return `${numbers.slice(0, 5)}.${numbers.slice(5, 10)} ${numbers.slice(10, 15)}.${numbers.slice(15)}`;
    if (numbers.length <= 32) return `${numbers.slice(0, 5)}.${numbers.slice(5, 10)} ${numbers.slice(10, 15)}.${numbers.slice(15, 21)} ${numbers.slice(21)}`;
    
    // Formato completo: 00000.00000 00000.000000 00000.000000 0 00000000000000
    return `${numbers.slice(0, 5)}.${numbers.slice(5, 10)} ${numbers.slice(10, 15)}.${numbers.slice(15, 21)} ${numbers.slice(21, 26)}.${numbers.slice(26, 32)} ${numbers.slice(32, 33)} ${numbers.slice(33, 47)}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatBarcode(e.target.value);
    onChange(formatted);
    setError("");
  };

  const validateBarcode = (barcode: string): boolean => {
    const numbers = barcode.replace(/\D/g, "");
    return numbers.length >= 47 && numbers.length <= 48;
  };

  const handleSubmit = () => {
    if (!validateBarcode(value)) {
      setError("Código de barras inválido. Deve conter 47 ou 48 dígitos.");
      return;
    }
    setError("");
    onSubmit();
  };

  return (
    <Card className="bg-gradient-card border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ScanLine className="h-5 w-5" />
          Código de Barras
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="barcode">Digite a linha digitável do boleto</Label>
          <Input
            id="barcode"
            placeholder="00000.00000 00000.000000 00000.000000 0 00000000000000"
            value={value}
            onChange={handleInputChange}
            className="font-mono text-sm"
            maxLength={54} // Máximo com formatação
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
        
        <div className="flex gap-2">
          <Button
            onClick={handleSubmit}
            disabled={!value.trim() || loading}
            className="flex-1"
          >
            {loading ? "Processando..." : "Processar Boleto"}
          </Button>
          
          {onScanClick && (
            <Button
              onClick={onScanClick}
              variant="outline"
              className="flex-shrink-0"
            >
              <ScanLine className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}