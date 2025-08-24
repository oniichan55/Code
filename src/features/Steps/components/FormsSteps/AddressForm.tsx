import { motion } from "framer-motion";
import { useCallback } from "react";
import { Control, FieldErrors, UseFormHandleSubmit } from "react-hook-form";

import InputForm from "@/components/InputForm/InputForm";
import ButtonsStep from "@/features/Steps/components/ButtonsStep/ButtonsStep";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import { AddressInfoData } from "@/features/Steps/Validations/AddressInfoValidation";

interface AddressFormProps {
  handleSubmit: UseFormHandleSubmit<AddressInfoData, undefined>;
  onSubmit: (data: AddressInfoData) => Promise<void>;
  control: Control<AddressInfoData, any>;
  inputConfigs: InputStepConfig[];
  handleBackClick: () => void;
  isLoadingUpdate: boolean;
  errors: FieldErrors<AddressInfoData>;
}

export function AddressForm({
  handleSubmit,
  onSubmit,
  control,
  inputConfigs,
  handleBackClick,
  isLoadingUpdate,
  errors,
}: AddressFormProps) {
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
              onChangeValue={input.onChange}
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
