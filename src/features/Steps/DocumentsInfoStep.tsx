import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import { Alert } from "@/components/ui/alert";
import { AuthRespondeDataModel } from "@/features/Auth/Model/AuthResponseModel";
import { DocumentsForm } from "@/features/Steps/components/FormsSteps/DocumentsForm";
import { useGetRegistrationStep } from "@/features/Steps/hook/useGetRegistrationStep";
import { useHCredProposal } from "@/features/Steps/hook/useHCredProposal";
import { useRegisterComplete } from "@/features/Steps/hook/useRegisterComplete";
import { useUpdateLogin } from "@/features/Steps/hook/useUpdateLogin";
import { GetStepDocumentsResponseDataModel } from "@/features/Steps/Model/GetRegistrationDocumentsStepModel";
import { NAME_GET_REGISTRATION_STEP, NAME_STEP_GET_REGISTRATION_DOCUMENTS_STEP } from "@/lib/consts";
import { updateVerifyRegistration, verifyAttributes } from "@/lib/utils";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { useAuth } from "@/provider/AuthProvider";
import { useMultiStepStateStore } from "@/provider/MultiStepStateProvider";
import { queryClient } from "@/provider/TansTackProvider";

import {
  defaultDocumentsInfoValues,
  DocumentsInfoData,
  documentsInfoSchema,
} from "./Validations/DocumentsInfoValidation";

const REGISTRATION_STEP_DOCUMENTS = 1;

interface DocumentsInfoStepProps {
  setStepIndex: (index: number) => void;
  stepIndex: number;
  mode?: "edit" | "create";
  onClose: () => void;
}

export default function DocumentsInfoStep({
  setStepIndex,
  stepIndex,
  mode = "create",
  onClose,
}: DocumentsInfoStepProps) {
  const { handleSubmit, reset, setValue } = useForm<DocumentsInfoData>({
    resolver: zodResolver(documentsInfoSchema),
    defaultValues: defaultDocumentsInfoValues,
  });
  const [previews, setPreviews] = useState<{ [key: string]: string }>({});
  const { mutateUpdate, isLoadingUpdate, statusUpdate } = useUpdateLogin();
  const { user, idAbandonedCart } = useAuth();
  const { mutateRegisterComplete, isLoadingRegisterComplete, statusRegisterComplete, dataRegisterComplete } =
    useRegisterComplete();
  const { mutateHCredProposal } = useHCredProposal();
  const { dataVerifyRegistration: stepDataDocuments, refetchVerifyRegistration: refetchVerifyDocuments } =
    useGetRegistrationStep<GetStepDocumentsResponseDataModel>({
      id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id) || 0,
      name: NAME_STEP_GET_REGISTRATION_DOCUMENTS_STEP,
      enabled: mode === "edit",
    });
  const { getFormDataSlice, updateFormData } = useMultiStepStateStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (stepDataDocuments?.cardFrontPath !== undefined && stepDataDocuments?.cardFrontPath !== null) {
      if (stepDataDocuments.cardFrontPath !== getFormDataSlice(["cardFront"]).cardFront) {
        updateFormData({
          cardFront: stepDataDocuments.cardFrontPath,
          cardBack: stepDataDocuments.cardBackPath,
          selfieCard: stepDataDocuments.selfieCardPath,
          selfieCardBack: stepDataDocuments.selfieCardBack,
          dockRgOrCnh: stepDataDocuments.docRgOrCnhPath,
        });
        resetValues();
        setPreviewsValues();
      }
    }
  }, [stepDataDocuments]);

  useEffect(() => {
    (async () => {
      if (!isLoadingRegisterComplete && statusRegisterComplete === "success" && dataRegisterComplete) {
        await mutateHCredProposal({
          id: dataRegisterComplete.data.id as number,
          photos: dataRegisterComplete.data.photos as boolean,
        });
        onClose();
      }
    })();
  }, [isLoadingRegisterComplete, statusRegisterComplete, dataRegisterComplete]);

  function resetValues() {
    const { cardFront, cardBack, selfieCard, selfieCardBack, dockRgOrCnh } = getFormDataSlice([
      "cardFront",
      "cardBack",
      "selfieCard",
      "selfieCardBack",
      "dockRgOrCnh",
    ]);
    reset({
      cardFront: cardFront,
      cardBack: cardBack,
      selfieCard: selfieCard,
      selfieCardBack: selfieCardBack,
      dockRgOrCnh: dockRgOrCnh,
    });
  }

  function setPreviewsValues() {
    // eslint-disable-next-line @eslint-react/hooks-extra/no-direct-set-state-in-use-effect
    setPreviews((prev) => ({
      ...prev,
      cardFront: stepDataDocuments?.cardFrontPath || "",
      cardBack: stepDataDocuments?.cardBackPath || "",
      selfieCard: stepDataDocuments?.selfieCardPath || "",
      selfieCardBack: stepDataDocuments?.selfieCardBack || "",
      dockRgOrCnh: stepDataDocuments?.docRgOrCnhPath || "",
    }));
  }

  const handleBackClick = useCallback(() => {
    setStepIndex(stepIndex - 1);
  }, [setStepIndex, stepIndex]);

  const onSubmit = useCallback(
    async (data: DocumentsInfoData) => {
      const { cardBack, selfieCard, selfieCardBack, cardFront, dockRgOrCnh } = data;
      const payloadData = {
        id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id),
        selfieCardPath: selfieCard,
        selfieCardBackPath: selfieCardBack,
        cardBackPath: cardBack,
        cardFrontPath: cardFront,
        docRgOrCnhPath: dockRgOrCnh,
        step: REGISTRATION_STEP_DOCUMENTS,
      };

      if (!isLoadingUpdate) {
        mutateUpdate(
          { userData: payloadData, name: "documents" },
          {
            onSuccess: async (dataResponse: ResponseModel<AuthRespondeDataModel>) => {
              const formDataAux: GetStepDocumentsResponseDataModel = {
                selfieCardPath: selfieCard || "",
                selfieCardBack: selfieCardBack || "",
                cardFrontPath: cardFront || "",
                cardBackPath: cardBack || "",
                docRgOrCnhPath: dockRgOrCnh || "",
                id: String(user?.id),
              };
              try {
                await mutateRegisterComplete({
                  id: Number((dataResponse.data as any).registrationId),
                });

                verifyDocuments(data);

                updateDateQuery(formDataAux, Number(user?.id), data);
                updateVerifyRegistration(String(payloadData.id), REGISTRATION_STEP_DOCUMENTS);

                if (mode === "create") {
                  await refetchVerifyDocuments();
                  navigate("/thank-you");
                }
              } catch (error) {
                console.error("Erro ao executar mutateRegisterComplete:", error);
                toast.warning((error as AxiosError<ResponseModel<AuthRespondeDataModel>>).response?.data?.message, {
                  closeOnClick: true,
                });
                onClose();
              }
            },
            onError: (error) => {
              console.error("Erro na mutação submit (mutateUpdate):", error);
              // Lidar com o erro da mutateUpdate
              // toast.error("Falha ao enviar os documentos. Por favor, tente novamente.");
            },
          },
        );
      }
    },
    [mutateUpdate, isLoadingUpdate, statusUpdate, user?.id, refetchVerifyDocuments, mode, updateDateQuery],
  );

  function verifyDocuments(data: DocumentsInfoData) {
    if (verifyAttributes(data, ["cardFront", "cardBack", "selfieCard", "selfieCardBack", "dockRgOrCnh"])) {
      toast.warning("Registro concluído com sucesso, mas alguns documentos não foram enviados.", {
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
      });
    }
  }

  function updateDateQuery(formDataAux: GetStepDocumentsResponseDataModel, id: number, data: DocumentsInfoData) {
    const keyQuerieDataAddress = [NAME_GET_REGISTRATION_STEP, id, NAME_STEP_GET_REGISTRATION_DOCUMENTS_STEP];
    queryClient.setQueryData(keyQuerieDataAddress, formDataAux);
    if (mode === "create") {
      updateFormData({
        ...data,
        step: REGISTRATION_STEP_DOCUMENTS,
      });
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6 w-full max-w-3xl mx-auto px-4"
    >
      <Alert className="block bg-blue-900/20 border-blue-700">
        <div className="flex items-start gap-3">
          <div>
            <h3 className="font-medium text-white">Importante</h3>
            <p className="text-xs md:text-sm text-blue-200">
              Certifique-se de que todos os documentos estejam legíveis e com boa qualidade de imagem.
            </p>
          </div>
        </div>
      </Alert>

      {/* Document Sections */}
      <DocumentsForm
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        isLoadingUpdate={isLoadingUpdate}
        handleBackClick={handleBackClick}
        setPreviews={setPreviews}
        setValue={setValue}
        previews={previews}
      />
    </motion.div>
  );
}
