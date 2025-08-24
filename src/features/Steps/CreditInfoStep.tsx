import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useCallback, useMemo } from "react";
import { useForm, UseFormReset } from "react-hook-form";
import { BsCreditCard } from "react-icons/bs";
import { FaCalendarAlt, FaExclamationTriangle, FaLock, FaUser } from "react-icons/fa";

import { Alert } from "@/components/ui/alert";
import { CreditForm } from "@/features/Steps/components/FormsSteps/CreditForm";
import { useGetRegistrationStep } from "@/features/Steps/hook/useGetRegistrationStep";
import { FieldMap, useSyncStepData } from "@/features/Steps/hook/useSyncStepData";
import { useUpdateLogin } from "@/features/Steps/hook/useUpdateLogin";
import { GetStepPaymentResponseDataModel } from "@/features/Steps/Model/GetRegistrationPaymentStepModel";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import {
  CreditInfoData,
  creditInfoSchema,
  defaultCreditInfoValues,
} from "@/features/Steps/Validations/CreditInfoValidation";
import { NAME_GET_REGISTRATION_STEP, NAME_STEP_GET_REGISTRATION_PAYMENT_STEP } from "@/lib/consts";
import { formatCardNumber, formatExpirationDate } from "@/lib/formats";
import { updateVerifyRegistration } from "@/lib/utils";
import { useAuth } from "@/provider/AuthProvider";
import { useMultiStepStateStore } from "@/provider/MultiStepStateProvider";
import { queryClient } from "@/provider/TansTackProvider";

const REGISTRATION_STEP_PAYMENT = 6;

interface CreditInfoStepProps {
  setStepIndex: (index: number) => void;
  stepIndex: number;
  mode?: "edit" | "create";
}

export default function CreditInfoStep({ setStepIndex, stepIndex, mode }: CreditInfoStepProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreditInfoData>({
    resolver: zodResolver(creditInfoSchema),
    defaultValues: defaultCreditInfoValues,
  });
  const { mutateUpdate, isLoadingUpdate, statusUpdate } = useUpdateLogin();
  const { user, idAbandonedCart } = useAuth();
  const { dataVerifyRegistration: stepDataPayment, refetchVerifyRegistration: refetchVerifyPayment } =
    useGetRegistrationStep<GetStepPaymentResponseDataModel>({
      id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id) || 0,
      name: NAME_STEP_GET_REGISTRATION_PAYMENT_STEP,
      enabled: mode === "edit",
    });
  const { updateFormData, getFormDataSlice, formData } = useMultiStepStateStore();

  const inputsStep: InputStepConfig[] = useMemo(
    () => [
      {
        name: "cardNumber",
        placeholder: "Número do Cartão",
        icon: <BsCreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        format: formatCardNumber,
        divClassName: "md:col-span-2",
      },
      {
        name: "cardHolderName",
        placeholder: "Nome no Cartão",
        icon: <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        divClassName: "md:col-span-2",
      },
      {
        name: "expirationDate",
        placeholder: "Validade (MM/AA)",
        icon: <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        format: formatExpirationDate,
      },
      {
        name: "cvv",
        placeholder: "CVV",
        icon: <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        type: "password",
      },
    ],
    [],
  );
  const fieldMap = useMemo(
    () => [
      {
        cardNumber: "card_number",
        cardHolderName: "card_name",
        expirationDate: "card_expiry",
        cvv: "card_cvv",
      },
    ],
    [],
  );
  const dataStep: any = stepDataPayment?.card_number
    ? {
        ...stepDataPayment,
        card_number: formatCardNumber(stepDataPayment.card_number.toString()),
        card_expiry: formatExpirationDate(stepDataPayment.card_expiry),
      }
    : formData;

  useSyncStepData({
    stepData: dataStep as GetStepPaymentResponseDataModel,
    getGlobalStateValue: (key) => getFormDataSlice([key])[key],
    updateGlobalState: updateFormData,
    reset: reset as UseFormReset<CreditInfoData>,
    fieldMap: fieldMap[0] as FieldMap<CreditInfoData, GetStepPaymentResponseDataModel>,
  });

  const handleNextClick = useCallback(() => {
    setStepIndex(stepIndex + 1);
  }, [setStepIndex, stepIndex]);

  const handleBackClick = useCallback(() => {
    setStepIndex(stepIndex - 1);
  }, [setStepIndex, stepIndex]);

  const onSubmit = useCallback(
    async (data: CreditInfoData) => {
      const { cardNumber, cardHolderName, expirationDate, cvv } = data;
      const payloadData = {
        id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id),
        cardNumber: cardNumber.replace(/\D/g, ""),
        cardName: cardHolderName,
        cardExpiry: expirationDate.replace(/\D/g, ""),
        cardCvv: cvv,
        step: REGISTRATION_STEP_PAYMENT,
      };

      if (!isLoadingUpdate) {
        mutateUpdate(
          { userData: payloadData, name: "payment" },
          {
            onSuccess: () => {
              const formDataAux: GetStepPaymentResponseDataModel = {
                card_cvv: data.cvv,
                card_expiry: data.expirationDate,
                card_name: data.cardHolderName,
                card_number: Number(data.cardNumber.replace(/\D/g, "")),
                id: String(user?.id),
              };
              if (mode === "create") {
                refetchVerifyPayment();
              }

              updateDateQuery(formDataAux, payloadData.id, data);
              updateVerifyRegistration(String(payloadData.id), REGISTRATION_STEP_PAYMENT);
              handleNextClick();
            },
            onError: (error) => {
              console.error("Erro na mutação submit:", error);
            },
          },
        );
      }
    },
    [
      mutateUpdate,
      isLoadingUpdate,
      statusUpdate,
      user?.id,
      refetchVerifyPayment,
      mode,
      updateDateQuery,
      handleNextClick,
    ],
  );

  function updateDateQuery(formDataAux: GetStepPaymentResponseDataModel, id: number, data: CreditInfoData) {
    const keyQuerieDataAddress = [NAME_GET_REGISTRATION_STEP, id, NAME_STEP_GET_REGISTRATION_PAYMENT_STEP];
    queryClient.setQueryData(keyQuerieDataAddress, formDataAux);
    if (mode === "create") {
      updateFormData({
        ...data,
        cardNumber: data.cardNumber.replace(/\D/g, ""),
        expirationDate: data.expirationDate.replace(/\D/g, ""),
        step: REGISTRATION_STEP_PAYMENT,
      });
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6 w-full max-w-2xl mx-auto"
    >
      <Alert variant="destructive" className="block bg-red-900/20 border-red-700">
        <div className="flex items-start gap-3">
          <FaExclamationTriangle className="h-5 w-5 text-red-400 mt-0.5" />
          <div>
            <p className="text-xs md:text-sm text-red-200">
              É necessário ter um cartão de crédito válido com limite disponível.
            </p>
          </div>
        </div>
      </Alert>

      <div className="space-y-2">
        <h2 className="text-xl md:text-2xl font-bold text-white">Informações do Cartão</h2>
        <p className="text-gray-400">Preencha os dados do seu cartão de crédito</p>
      </div>

      <CreditForm
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        control={control}
        inputConfigs={inputsStep}
        handleBackClick={handleBackClick}
        isLoadingUpdate={isLoadingUpdate}
        errors={errors}
      />
    </motion.div>
  );
}
