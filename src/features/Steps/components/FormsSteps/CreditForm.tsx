import { motion } from "framer-motion";
import { useCallback } from "react";
import { Control, FieldErrors, UseFormHandleSubmit } from "react-hook-form";

import InputForm from "@/components/InputForm/InputForm";
import ButtonsStep from "@/features/Steps/components/ButtonsStep/ButtonsStep";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import { CreditInfoData } from "@/features/Steps/Validations/CreditInfoValidation";

interface CreditFormProps {
  handleSubmit: UseFormHandleSubmit<
    {
      cardNumber: string;
      cardHolderName: string;
      expirationDate: string;
      cvv: string;
    },
    undefined
  >;
  onSubmit: (data: CreditInfoData) => Promise<void>;
  control: Control<
    {
      cardNumber: string;
      cardHolderName: string;
      expirationDate: string;
      cvv: string;
    },
    any
  >;
  inputConfigs: InputStepConfig[];
  handleBackClick: () => void;
  isLoadingUpdate: boolean;
  errors: FieldErrors<CreditInfoData>;
}

export function CreditForm({
  handleSubmit,
  onSubmit,
  control,
  inputConfigs,
  handleBackClick,
  isLoadingUpdate,
  errors,
}: CreditFormProps) {
  const handleNextClick = useCallback(() => {}, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {inputConfigs.map((input) => (
          <motion.div key={`input-${input.name}`} whileHover={{ scale: 1.01 }} className={input.divClassName ?? ""}>
            <InputForm
              icon={input.icon}
              errors={errors}
              control={control}
              name={input.name as any}
              placeholder={input.placeholder}
              format={input.format}
              type={input.type}
              className="h-12 text-sm md:text-base"
              value=""
            />
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <ButtonsStep onClickBack={handleBackClick} onClickNext={handleNextClick} loadingButtonNext={isLoadingUpdate} />
      </div>
    </form>
  );
}
