import { motion } from "framer-motion";
import { useCallback } from "react";
import { Control, FieldErrors, UseFormHandleSubmit } from "react-hook-form";

import InputForm from "@/components/InputForm/InputForm";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import { AdditionalDataInfo } from "@/features/Steps/Validations/AdditionalDataValidation";

import ButtonsStep from "../ButtonsStep/ButtonsStep";

interface AdditionalFormProps {
  handleSubmit: UseFormHandleSubmit<AdditionalDataInfo, undefined>;
  onSubmit: (data: AdditionalDataInfo) => void;
  control: Control<AdditionalDataInfo>;
  inputConfigs: InputStepConfig[];
  handleBackClick: () => void;
  isLoadingUpdate: boolean;
  errors: FieldErrors<AdditionalDataInfo>;
}

export function AdditionalForm({
  handleSubmit,
  onSubmit,
  control,
  inputConfigs,
  handleBackClick,
  isLoadingUpdate,
  errors,
}: AdditionalFormProps) {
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
              name={input.name}
              placeholder={input.placeholder}
              format={input.format}
              type={input.type}
              className="h-12 text-sm md:text-base"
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
