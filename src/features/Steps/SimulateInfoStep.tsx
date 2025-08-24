import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { lazy, Suspense, useCallback, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { FaPercentage } from "react-icons/fa";

import { Loading } from "@/components/Loading/Loading";
import { useGetRegistrationStep } from "@/features/Steps/hook/useGetRegistrationStep";
import { useSimulateHCred } from "@/features/Steps/hook/useSimulateHCred";
import { useUpdateLogin } from "@/features/Steps/hook/useUpdateLogin";
import { GetStepResponseDataModel } from "@/features/Steps/Model/GetRegistrationStepModel";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import { NAME_GET_REGISTRATION_STEP, NAME_STEP_GET_REGISTRATION_STEP } from "@/lib/consts";
import { formatCurrency, parseCurrency } from "@/lib/formats";
import { updateVerifyRegistration } from "@/lib/utils";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { HCredModel } from "@/Model/HCred/HCredModel";
import { useAuth } from "@/provider/AuthProvider";
import { useMultiStepStateStore } from "@/provider/MultiStepStateProvider";
import { queryClient } from "@/provider/TansTackProvider";

import { defaultSimulateInfoValues, SimulateInfoData, simulateInfoSchema } from "./Validations/SimulateInfoValidation";

const SimulateFormLazy = lazy(() => import("@/features/Steps/components/FormsSteps/SimulateForm"));

const REGISTRATION_STEP_SIMULATE = 2;

interface SimulateInfoStepProps {
  setStepIndex: (index: number) => void;
  stepIndex: number;
  mode?: "edit" | "create";
}

export default function SimulateInfoStep({ setStepIndex, stepIndex, mode = "create" }: SimulateInfoStepProps) {
  const { mutateUpdate, isLoadingUpdate, statusUpdate } = useUpdateLogin();
  const { user, idAbandonedCart } = useAuth();
  const { dataVerifyRegistration: stepDataSimulate } = useGetRegistrationStep<GetStepResponseDataModel>({
    id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id) || 0,
    name: NAME_STEP_GET_REGISTRATION_STEP,
    enabled: mode === "edit",
  });
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SimulateInfoData>({
    resolver: zodResolver(simulateInfoSchema),
    defaultValues: defaultSimulateInfoValues,
  });
  const { dataSimulateHCred, mutateSimulateHCred, isErrorSimulateHCred, isLoadingSimulateHCred } = useSimulateHCred(
    mode === "edit" ? Number(idAbandonedCart) : undefined,
  );
  const { getFormDataSlice, updateFormData } = useMultiStepStateStore();
  const inputConfigs = useMemo<InputStepConfig[]>(
    () => [
      {
        name: "selectedInstallment",
        placeholder: "Selecione as parcelas",
        icon: <FaPercentage className="text-blue-400" />,
        type: "radio",
      },
    ],
    [],
  );
  const cachedSimulateData = useMemo(() => {
    if (mode === "edit" && idAbandonedCart) {
      return queryClient.getQueryData<ResponseModel<HCredModel[]>>(["simulate-hcred", Number(idAbandonedCart)]);
    }
    return undefined;
  }, [mode, idAbandonedCart]);

  const simulateDataHCred = cachedSimulateData || dataSimulateHCred;

  useEffect(() => {
    console.log(errors);
  }, [errors]);

  useEffect(() => {
    (async () => {
      if (mode === "create") {
        const installmentLocalStorage = localStorage.getItem("installments");
        const loanAmountLocalStorage = localStorage.getItem("loanAmount");
        const { loanAmount, selectedInstallment } = getFormDataSlice(["selectedInstallment", "loanAmount"]);

        if (formatCurrency(Number(loanAmountLocalStorage)) === loanAmount) {
          setValue("selectedInstallment", String(installmentLocalStorage));
        } else {
          if (selectedInstallment !== undefined && selectedInstallment !== null) {
            setValue("selectedInstallment", String(selectedInstallment));
          }
        }

        if (loanAmount !== undefined && loanAmount !== null) {
          setValue("loanAmount", String(loanAmount));
        }

        await mutateSimulateHCred(parseCurrency(loanAmount) || 0);
      }
    })();
  }, [stepDataSimulate]);

  useEffect(() => {
    if (mode === "edit" && stepDataSimulate) {
      if (stepDataSimulate?.installment !== undefined && stepDataSimulate?.installment !== null) {
        setValue("selectedInstallment", String(stepDataSimulate?.installment));
      }

      if (stepDataSimulate?.amount !== undefined && stepDataSimulate?.amount !== null) {
        setValue("loanAmount", String(stepDataSimulate?.amount));
      }

      if (!cachedSimulateData) {
        mutateSimulateHCred(stepDataSimulate?.amount || 0);
      }

      updateFormData({
        loanAmount: formatCurrency(stepDataSimulate?.amount),
        selectedInstallment: String(stepDataSimulate?.installment),
      });
    }
  }, [stepDataSimulate]);

  const handleBackClick = useCallback(() => {
    setStepIndex(stepIndex - 1);
  }, [setStepIndex, stepIndex]);

  const handleNextClick = useCallback(() => {
    setStepIndex(stepIndex + 1);
  }, [setStepIndex, stepIndex]);

  const onSubmit = useCallback(
    async (data: SimulateInfoData) => {
      const { loanAmount, selectedInstallment } = data;
      const payloadData = {
        id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id),
        installment: Number(selectedInstallment),
        amount: parseCurrency(loanAmount) as number,
        step: REGISTRATION_STEP_SIMULATE,
        status: "init",
        pixKey: stepDataSimulate?.pix_key || "",
        hasCreditLimit: stepDataSimulate?.has_credit_limit || false,
      };

      if (!isLoadingUpdate) {
        mutateUpdate(
          { userData: payloadData },
          {
            onSuccess: () => {
              updateDateQuery(payloadData.id, payloadData.installment, selectedInstallment, loanAmount);
              updateVerifyRegistration(String(payloadData.id), REGISTRATION_STEP_SIMULATE);
              handleNextClick();
            },
            onError: (error) => {
              console.error("Erro na mutação edit:", error);
            },
          },
        );
      }
    },
    [mutateUpdate, isLoadingUpdate, statusUpdate, user?.id, mode, updateDateQuery, handleNextClick, idAbandonedCart],
  );

  function updateDateQuery(id: number, installment: number, selectedInstallment: string, loanAmount: string) {
    const keyQuerieDataSimulate = [NAME_GET_REGISTRATION_STEP, id, NAME_STEP_GET_REGISTRATION_STEP];
    queryClient.setQueryData(keyQuerieDataSimulate, (data: GetStepResponseDataModel) => {
      return { ...data, installment };
    });
    if (mode === "create") {
      updateFormData({
        loanAmount,
        selectedInstallment: String(selectedInstallment),
        step: REGISTRATION_STEP_SIMULATE,
      });
    }
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex flex-col gap-6"
      >
        <div className="space-y-2">
          <p className="text-white font-bold">Escolha em quantas parcelas pagar</p>
        </div>

        {simulateDataHCred && simulateDataHCred?.data?.length > 0 && (
          <div className="space-y-6">
            <Suspense fallback={<Loading />}>
              <SimulateFormLazy
                handleSubmit={handleSubmit}
                onSubmit={onSubmit}
                control={control}
                inputConfigs={inputConfigs}
                dataSimulateHCred={simulateDataHCred}
                stepDataSimulate={stepDataSimulate}
                handleBackClick={handleBackClick}
                mode={mode}
                isLoadingUpdate={isLoadingUpdate}
                watch={watch}
              />
            </Suspense>
          </div>
        )}
      </motion.div>

      {!isLoadingSimulateHCred && isErrorSimulateHCred && <Loading />}
    </>
  );
}
