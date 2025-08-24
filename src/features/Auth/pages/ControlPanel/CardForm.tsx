import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Schema de validação com zod
const cardFormSchema = z.object({
  cardholderName: z.string().min(1, "Nome do portador é obrigatório"),
  cardNumber: z.string().min(16, "Número do cartão deve ter pelo menos 16 dígitos"),
  expiryDate: z.string().min(5, "Data de validade é obrigatória (MM/YY)"),
  cvv: z.string().min(3, "CVV deve ter pelo menos 3 dígitos"),
});

export type CardFormValues = z.infer<typeof cardFormSchema>;

interface CardFormProps {
  onSubmit: (data: CardFormValues) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  error?: any;
}

export function CardForm({ onSubmit, onCancel, isLoading = false, error }: CardFormProps) {
  const form = useForm<CardFormValues>({
    resolver: zodResolver(cardFormSchema),
    defaultValues: {
      cardholderName: "",
      cardNumber: "",
      expiryDate: "",
      cvv: "",
    },
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = form;

  const onSubmitHandler = (data: CardFormValues) => {
    onSubmit(data);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : v;
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) return v.substring(0, 2) + "/" + v.substring(2, 4);
    return v;
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-4">
      {error && (
        <p className="text-sm text-red-500">
          Ocorreu um erro: {error.message || "Verifique os dados e tente novamente."}
        </p>
      )}

      {/* Nome do Portador */}
      <div className="space-y-2">
        <Label htmlFor="cardholderName">Nome do Portador</Label>
        <Controller
          name="cardholderName"
          control={control}
          render={({ field }) => <Input {...field} id="cardholderName" placeholder="João Silva" disabled={isLoading} />}
        />
        {errors.cardholderName && <p className="text-sm text-red-500">{errors.cardholderName.message}</p>}
      </div>

      {/* Número do Cartão */}
      <div className="space-y-2">
        <Label htmlFor="cardNumber">Número do Cartão</Label>
        <Controller
          name="cardNumber"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              id="cardNumber"
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              disabled={isLoading}
              onChange={(e) => field.onChange(formatCardNumber(e.target.value))}
            />
          )}
        />
        {errors.cardNumber && <p className="text-sm text-red-500">{errors.cardNumber.message}</p>}
      </div>

      {/* Validade + CVV */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="expiryDate">Validade</Label>
          <Controller
            name="expiryDate"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="expiryDate"
                placeholder="MM/YY"
                maxLength={5}
                disabled={isLoading}
                onChange={(e) => field.onChange(formatExpiryDate(e.target.value))}
              />
            )}
          />
          {errors.expiryDate && <p className="text-sm text-red-500">{errors.expiryDate.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="cvv">CVV</Label>
          <Controller
            name="cvv"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="cvv"
                type="password"
                placeholder="123"
                maxLength={4}
                disabled={isLoading}
                onChange={(e) => field.onChange(e.target.value.replace(/[^0-9]/g, ""))}
              />
            )}
          />
          {errors.cvv && <p className="text-sm text-red-500">{errors.cvv.message}</p>}
        </div>
      </div>

      {/* Botões */}
      <div className="flex gap-3 pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading} className="flex-1">
            Cancelar
          </Button>
        )}
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? "Salvando..." : "Salvar Cartão"}
        </Button>
      </div>

      {/* Info de segurança */}
      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
        <p className="text-xs text-blue-700 dark:text-blue-300">
          🔒 Seus dados são criptografados e armazenados com segurança. Nunca compartilhamos suas informações de cartão.
        </p>
      </div>
    </form>
  );
}

export default CardForm;
