import React from "react";
import { Control, Controller, SubmitErrorHandler, SubmitHandler, UseFormWatch } from "react-hook-form";
import { FaInfoCircle } from "react-icons/fa";

import MemoizedInstallmentOption from "@/components/MemoizedInstallmentOption/MemoizedInstallmentOption";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";
import { RadioGroup } from "@/components/ui/radio-group";
import ButtonsStep from "@/features/Steps/components/ButtonsStep/ButtonsStep";
import { GetStepResponseDataModel } from "@/features/Steps/Model/GetRegistrationStepModel";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import { SimulateInfoData } from "@/features/Steps/Validations/SimulateInfoValidation";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { HCredModel } from "@/Model/HCred/HCredModel";

interface SimulateFormProps {
  handleSubmit: (
    onValid: SubmitHandler<SimulateInfoData>,
    onInvalid?: SubmitErrorHandler<SimulateInfoData> | undefined,
  ) => (e?: React.BaseSyntheticEvent) => Promise<void>;
  onSubmit: (data: SimulateInfoData) => Promise<void>;
  control: Control<SimulateInfoData>;
  inputConfigs: InputStepConfig[];
  dataSimulateHCred: ResponseModel<HCredModel[]> | undefined;
  stepDataSimulate: GetStepResponseDataModel | undefined;
  handleBackClick: () => void;
  mode?: "edit" | "create";
  isLoadingUpdate: boolean;
  watch: UseFormWatch<SimulateInfoData>;
}

export default function SimulateForm({
  handleSubmit,
  onSubmit,
  control,
  inputConfigs,
  dataSimulateHCred,
  handleBackClick,
  mode,
  isLoadingUpdate,
  watch,
}: SimulateFormProps) {
  return (
    <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      {inputConfigs.map((input) => (
        <div key={input.name} className="space-y-2">
          <Label className="text-gray-300">Parcelamento</Label>
          <Controller
            name="selectedInstallment"
            control={control}
            render={({ field }) => (
              <RadioGroup onValueChange={field.onChange} value={field.value} className="grid gap-4 md:grid-cols-2">
                {dataSimulateHCred?.data
                  ?.filter((_, index) => index < 10)
                  .map((option) => (
                    <MemoizedInstallmentOption key={`installment-${option.prazo}`} option={option} field={field} />
                  ))}
              </RadioGroup>
            )}
          />
        </div>
      ))}

      <Alert className="block bg-blue-900/20 border-blue-700">
        <div className="gap-3">
          <div className="flex items-center gap-3">
            <FaInfoCircle className="h-5 w-5 text-blue-400 mt-0.5" />
            <AlertTitle className="text-white">Opções de Parcelamento</AlertTitle>
          </div>
          <div>
            <AlertDescription className="text-blue-200">
              <div className="flex flex-col flex-wrap gap-4 mt-2">
                {inputConfigs.map((input) => (
                  <div key={input.name} className="flex items-center gap-2">
                    {input.icon}
                    <span>
                      {input.name === "selectedInstallment" ? "Parcelamento" : ""}:{" "}
                      <strong>
                        {watch("selectedInstallment") ? `${watch("selectedInstallment")}x` : "Não selecionado"}
                      </strong>
                    </span>
                  </div>
                ))}
              </div>
            </AlertDescription>
          </div>
        </div>
      </Alert>

      <div className="flex items-center justify-between">
        <ButtonsStep
          onClickBack={handleBackClick}
          onClickNext={() => {}}
          disabledBack={mode === "edit"}
          loadingButtonNext={isLoadingUpdate}
        />
      </div>
    </form>
  );
}
