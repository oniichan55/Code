import { motion } from "framer-motion";
import { useCallback } from "react";
import { Control, Controller, FieldErrors, UseFormHandleSubmit } from "react-hook-form";

import InputForm from "@/components/InputForm/InputForm";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import { ConfirmationInfoData } from "@/features/Steps/Validations/ConfirmationInfoValidation";

import ButtonsStep from "../ButtonsStep/ButtonsStep";

interface ConfirmationFormProps {
  handleSubmit: UseFormHandleSubmit<
    {
      pixKey: string;
      hasCreditLimit: boolean;
      loanAmount: string;
      selectedInstallment: string;
    },
    undefined
  >;
  onSubmit: (data: ConfirmationInfoData) => void;
  control: Control<ConfirmationInfoData>;
  inputConfigs: InputStepConfig[];
  handleBackClick: () => void;
  isLoadingRegister: boolean;
  errors: FieldErrors<ConfirmationInfoData>;
}

export function ConfirmationForm({
  handleSubmit,
  onSubmit,
  control,
  inputConfigs,
  handleBackClick,
  isLoadingRegister,
  errors,
}: ConfirmationFormProps) {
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
              disabled={input.disabled}
            />
          </motion.div>
        ))}
        <motion.div className="md:col-span-2 flex items-center space-x-2 mt-4" whileHover={{ scale: 1.01 }}>
          <Controller
            name="hasCreditLimit"
            control={control}
            render={({ field }) => (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasCreditLimit"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="h-5 w-5 border-gray-400 data-[state=checked]:bg-blue-500 text-white"
                />
                <Label htmlFor="hasCreditLimit" className="text-gray-300">
                  Confirmo que meu cartão de crédito possui limite disponível para o empréstimo
                </Label>
              </div>
            )}
          />
        </motion.div>
        {errors.hasCreditLimit && (
          <div className="md:col-span-2 text-red-400 text-sm">{errors.hasCreditLimit.message}</div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <ButtonsStep
          onClickBack={handleBackClick}
          onClickNext={handleNextClick}
          loadingButtonNext={isLoadingRegister}
        />
      </div>
    </form>
  );
}
