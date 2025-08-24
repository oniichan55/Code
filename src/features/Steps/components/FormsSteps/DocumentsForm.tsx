import imageCompression from "browser-image-compression";
import { ArrowRight, Camera, CreditCard, Upload } from "lucide-react";
import React, { Dispatch, SetStateAction, useMemo, useState } from "react";
import { UseFormHandleSubmit, UseFormSetValue } from "react-hook-form";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { DocumentsInfoData } from "@/features/Steps/Validations/DocumentsInfoValidation";
import { useLoading } from "@/hook/useLoading";

import ButtonsStep from "../ButtonsStep/ButtonsStep";
import { ContractAcceptanceDialog } from "../ContractAcceptanceDialog/ContractAcceptanceDialog";
import RenderUploadArea from "../RenderUploadArea/RenderUploadArea";
import { DocumentsCardForm } from "./DocumentsCardForm";

interface DocumentsFormProps {
  handleSubmit: UseFormHandleSubmit<
    {
      selfieCard?: string | undefined;
      selfieCardBack?: string | undefined;
      cardFront?: string | undefined;
      cardBack?: string | undefined;
      dockRgOrCnh?: string | undefined;
    },
    undefined
  >;
  onSubmit: (data: DocumentsInfoData) => void;
  handleBackClick: () => void;
  isLoadingUpdate: boolean;
  setValue: UseFormSetValue<{
    selfieCard?: string | undefined;
    selfieCardBack?: string | undefined;
    cardFront?: string | undefined;
    cardBack?: string | undefined;
    dockRgOrCnh?: string | undefined;
  }>;
  setPreviews: Dispatch<SetStateAction<{ [key: string]: string }>>;
  previews: {
    [key: string]: string;
  };
}

export interface DocumentsCardFormType {
  id: string;
  label: string;
  icon: React.ReactNode;
  titleCard: string;
  subTitleCard: string;
  popoverIcon: React.ReactNode;
  popoverTriggerTitle: string;
  popoverContent: {
    id: string;
    popoverContent: React.ReactNode;
  }[];
}

export function DocumentsForm({
  handleSubmit,
  onSubmit,
  handleBackClick,
  isLoadingUpdate,
  previews,
  setValue,
  setPreviews,
}: DocumentsFormProps) {
  const [isChecked, setIsChecked] = useState(false);
  const { startLoading, stopLoading } = useLoading();
  const documentsCardForm: DocumentsCardFormType[] = useMemo(
    () => [
      {
        id: "dockRgOrCnh",
        label: "RG ou CNH",
        icon: <CreditCard className="h-5 w-5 text-slate-400" />,
        titleCard: "Documento de Identificação",
        subTitleCard: "Envie uma foto da frente do seu RG ou CNH",
        popoverIcon: <Upload className="h-4 w-4" />,
        popoverTriggerTitle: "Enviar",
        popoverContent: [
          {
            id: "dockRgOrCnh",
            popoverContent: (
              <RenderUploadArea
                id="dockRgOrCnh"
                label="RG ou CNH"
                handleFileUploadClick={handleFileUploadClick}
                handlePreviewFile={handlePreviewFile}
                handlePhotoTaken={handlePhotoTaken}
                previews={previews}
              />
            ),
          },
        ],
      },
      {
        id: "selfieCard",
        label: "Selfie com Cartão",
        icon: <Camera className="h-5 w-5 text-slate-400" />,
        titleCard: "Selfie com Cartão",
        subTitleCard: "Envie selfies segurando a frente e verso do cartão",
        popoverIcon: <Upload className="h-4 w-4" />,
        popoverTriggerTitle: "Enviar",
        popoverContent: [
          {
            id: "selfieCard",
            popoverContent: (
              <RenderUploadArea
                id="selfieCard"
                label="Selfie com Frente"
                handleFileUploadClick={handleFileUploadClick}
                handlePreviewFile={handlePreviewFile}
                handlePhotoTaken={handlePhotoTaken}
                previews={previews}
              />
            ),
          },
          {
            id: "selfieCardBack",
            popoverContent: (
              <RenderUploadArea
                id="selfieCardBack"
                label="Selfie com Verso"
                handleFileUploadClick={handleFileUploadClick}
                handlePreviewFile={handlePreviewFile}
                handlePhotoTaken={handlePhotoTaken}
                previews={previews}
              />
            ),
          },
        ],
      },
      {
        id: "cardFront",
        label: "Frente do Cartão",
        icon: <CreditCard className="h-5 w-5 text-slate-400" />,
        titleCard: "Fotos do Cartão",
        subTitleCard: "Envie fotos da frente e verso do seu cartão",
        popoverIcon: <Upload className="h-4 w-4" />,
        popoverTriggerTitle: "Enviar",
        popoverContent: [
          {
            id: "cardFront",
            popoverContent: (
              <RenderUploadArea
                id="cardFront"
                label="Frente do Cartão"
                handleFileUploadClick={handleFileUploadClick}
                handlePreviewFile={handlePreviewFile}
                handlePhotoTaken={handlePhotoTaken}
                previews={previews}
              />
            ),
          },
          {
            id: "cardBack",
            popoverContent: (
              <RenderUploadArea
                id="cardBack"
                label="Verso do Cartão"
                handleFileUploadClick={handleFileUploadClick}
                handlePreviewFile={handlePreviewFile}
                handlePhotoTaken={handlePhotoTaken}
                previews={previews}
              />
            ),
          },
        ],
      },
    ],
    [previews],
  );

  function handleFileUploadClick(id: string) {
    const inputElement = document.getElementById(id) as HTMLInputElement | null;
    inputElement?.click();
  }

  async function compressImage(file: File): Promise<File> {
    const options = {
      maxSizeMB: 1, // Define o tamanho máximo em MB (ajuste conforme necessário)
      maxWidthOrHeight: 1920, // Define a largura ou altura máxima (ajuste)
      useWebWorker: true, // Usa Web Workers para melhor performance, não bloqueando a thread principal
      // existem outras opções como initialQuality, exifOrientation, etc.
    };
    try {
      const compressedFile = await imageCompression(file, options);
      return compressedFile;
    } catch (error) {
      console.error("Erro ao comprimir a imagem:", error);
      toast.error("Ocorreu um erro ao otimizar a imagem. Tente novamente.");
      throw error; // Re-throw para que a função chamadora possa lidar com isso
    }
  }

  function handlePreviewFile(id: keyof DocumentsInfoData, event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();

      reader.onerror = (error) => {
        console.error(`Erro ao ler o arquivo ${id}:`, error);
        setPreviews((prev) => ({ ...prev, [id]: "" }));
        setValue(id, "");
      };

      reader.onloadend = async () => {
        if (reader.error) return;

        try {
          startLoading();
          const compressedFile = await compressImage(file);

          const compressedReader = new FileReader();
          compressedReader.onerror = (error) => {
            console.error(`Erro ao ler o arquivo comprimido ${id}:`, error);
            setPreviews((prev) => ({ ...prev, [id]: "" }));
            setValue(id, "");
            toast.error("Erro ao ler o arquivo comprimido. Tente novamente.");
          };
          compressedReader.onloadend = () => {
            if (compressedReader.error) return;
            if (typeof compressedReader.result === "string") {
              const dataUrl = compressedReader.result;
              setPreviews((prevPreviews) => ({
                ...prevPreviews,
                [id]: dataUrl,
              }));
              setValue(id, dataUrl);
            }
          };
          compressedReader.readAsDataURL(compressedFile);
        } catch (compressionError) {
          console.error(`Erro ao otimizar a foto tirada para ${id}:`, compressionError);
          setPreviews((prev) => ({ ...prev, [id]: "" }));
          toast.error("Erro ao otimizar a foto tirada. Tente novamente.");
          setValue(id, "");
        }
        stopLoading();
      };
      (async () => {
        try {
          startLoading();
          const compressedFile = await compressImage(file);
          const dataUrl = await imageCompression.getDataUrlFromFile(compressedFile); // Helper da biblioteca
          setPreviews((prevPreviews: { [key: string]: string }) => ({
            ...prevPreviews,
            [id]: dataUrl,
          }));
          setValue(id, dataUrl);
        } catch (error) {
          console.error(`Erro ao otimizar a foto tirada para ${id}:`, error);
          setPreviews((prev: { [key: string]: string }) => ({ ...prev, [id]: "" }));
          toast.error("Erro ao otimizar a foto tirada. Tente novamente.");
          setValue(id, "");
        }
        stopLoading();
      })();
    }
  }

  async function handlePhotoTaken(id: keyof DocumentsInfoData, photoDataUrl: string) {
    if (!photoDataUrl) return;

    try {
      const blob = await imageCompression.getFilefromDataUrl(photoDataUrl, "photo.jpg");
      const file = new File([blob], "photo_from_camera.jpg", { type: blob.type });

      const compressedFile = await compressImage(file);

      const compressedDataUrl = await imageCompression.getDataUrlFromFile(compressedFile);

      setValue(id, compressedDataUrl);
      setPreviews((prev: { [key: string]: string }) => ({ ...prev, [id]: compressedDataUrl }));
    } catch (error) {
      console.error(`Erro ao otimizar a foto tirada para ${id}:`, error);
      setValue(id, "");
      setPreviews((prev: { [key: string]: string }) => ({ ...prev, [id]: "" }));
      toast.error("Erro ao processar a foto. Tente novamente.");
    }
  }

  return (
    <>
      <div className="grid gap-6">
        <DocumentsCardForm fields={documentsCardForm} />
      </div>

      <div className="space-y-2">
        <div className="flex items-start space-x-2 mt-4">
          <Checkbox
            id={`terms`}
            aria-label="Aceitar termos do contrato"
            onCheckedChange={(checked: boolean) => setIsChecked(checked === true)}
            checked={isChecked}
          />

          <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 relative">
            Declaro que li, compreendi e aceito integralmente os termos do
            <ContractAcceptanceDialog loanId="1" isChecked={isChecked} setIsChecked={setIsChecked} />
          </Label>
        </div>{" "}
      </div>

      {/* Form and Submit Button */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 flex flex-col gap-2 md:flex-row items-center justify-between"
      >
        <ButtonsStep
          onClickBack={handleBackClick}
          classNameDivButtonBack="w-full md:w-min"
          buttonNext={
            <Button
              type="submit"
              className="w-full md:w-auto gap-2 bg-green-600 hover:bg-green-700"
              disabled={isLoadingUpdate || !isChecked}
            >
              {isLoadingUpdate ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-e-transparent" />
                  Processando...
                </div>
              ) : (
                <>
                  Solicitar Empréstimo
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          }
        />
      </form>
    </>
  );
}
