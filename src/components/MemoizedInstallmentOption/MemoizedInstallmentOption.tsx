import { motion } from "framer-motion";
import { memo } from "react";
import { ControllerRenderProps } from "react-hook-form";

import { formatCurrency } from "@/lib/formats";

import { Card } from "../ui/card";
import { RadioGroupItem } from "../ui/radio-group";

interface MemoizedInstallmentOptionProps {
  option: any;
  field: ControllerRenderProps<
    {
      selectedInstallment: string;
      loanAmount: string;
    },
    "selectedInstallment"
  >;
}

const MemoizedInstallmentOption = memo(({ option, field }: MemoizedInstallmentOptionProps) => (
  <motion.div key={`installment-${option.prazo}`} whileHover={{ scale: 1.02 }}>
    <label htmlFor={`installment-${option.prazo}`} className="block cursor-pointer">
      <Card
        className={`p-5 transition-all border-2 ${
          field.value === String(option.prazo)
            ? "border-blue-500 bg-blue-500/10 shadow-lg"
            : "border-gray-700 hover:border-gray-600 bg-gray-800"
        }`}
      >
        <div className="flex flex-col space-y-3">
          <div className="flex items-center gap-3">
            <RadioGroupItem
              value={String(option.prazo)}
              id={`installment-${option.prazo}`}
              className="h-4 w-4 border-2 data-[state=checked]:border-blue-500"
            />
            <span className="text-base font-semibold">{option.prazo}x parcelas</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Parcela</span>
              <span className="font-medium">{formatCurrency(option.parcela)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total</span>
              <span className="font-medium">{formatCurrency(option.limite)}</span>
            </div>
          </div>
        </div>
      </Card>
    </label>
  </motion.div>
));

export default MemoizedInstallmentOption;
