import { memo, useCallback } from "react";
import { Control, FieldErrors, UseFormHandleSubmit } from "react-hook-form";

import InputForm from "@/components/InputForm/InputForm";
import ButtonsStep from "@/features/Steps/components/ButtonsStep/ButtonsStep";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import { ProfileInfoData } from "@/features/Steps/Validations/ProfileInfoValidation";

interface ProfileFormProps {
  handleSubmit: UseFormHandleSubmit<
    {
      fullName: string;
      email: string;
      phone: string;
      loanAmount: string;
    },
    undefined
  >;
  onSubmit: (data: ProfileInfoData) => Promise<void>;
  control: Control<ProfileInfoData, any>;
  inputConfigs: InputStepConfig[];
  isLoadingRegister: boolean;
  errors: FieldErrors<ProfileInfoData>;
}

const ProfileForm = memo(
  ({ handleSubmit, onSubmit, control, inputConfigs, isLoadingRegister, errors }: ProfileFormProps) => {
    const handleBackClick = useCallback(() => {}, []); // Array vazio pois não depende de nada externo aqui

    const handleNextClick = useCallback(() => {
      // Se o botão "Próximo" padrão fosse usado e precisasse de lógica
    }, []);

    return (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-6">
          {inputConfigs.map((input) => (
            <div className={input.divClassName ?? ""} key={`container-input-${input.name}`}>
              <InputForm
                key={`input-${input.name}`}
                icon={input.icon}
                errors={errors}
                control={control}
                name={input.name as any}
                placeholder={input.placeholder}
                format={input.format}
                type={input.type}
              />
            </div>
          ))}

          <div className="col-span-2 flex items-center justify-between">
            <ButtonsStep
              onClickBack={handleBackClick}
              onClickNext={handleNextClick}
              disabledBack={true}
              key="buttons-step-profile"
              loadingButtonNext={isLoadingRegister}
            />
          </div>
        </div>
      </form>
    );
  },
);

export default ProfileForm;
