import { lazy, Suspense, useEffect, useState } from "react";

import { Loading } from "@/components/Loading/Loading";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/provider/AuthProvider";
import { useModalLoanStore } from "@/provider/ModalLoanProvider";

const SimulateInfoStepLazy = lazy(() => import("@/features/Steps/SimulateInfoStep"));
const AdditionalDataInfoStepLazy = lazy(() => import("@/features/Steps/AdditionalDataInfoStep"));
const AddressInfoStepLazy = lazy(() => import("@/features/Steps/AddressInfoStep"));
const ConfirmationInfoStepLazy = lazy(() => import("@/features/Steps/ConfirmationInfoStep"));
const CreditInfoStepLazy = lazy(() => import("@/features/Steps/CreditInfoStep"));
const DocumentsInfoStepLazy = lazy(() => import("@/features/Steps/DocumentsInfoStep"));

interface LoanApplicationModalProps {
  isOpen: boolean;
}

export default function LoanApplicationModal({ isOpen }: LoanApplicationModalProps) {
  const { verifyRegistration } = useAuth();
  const { setModal } = useModalLoanStore();

  const [stepIndex, setStepIndex] = useState(1);
  const progress = ((stepIndex - 1) / 5) * 100;

  const getStepTitle = () => {
    switch (stepIndex) {
      case 1:
        return "Etapa 1: Simulação";
      case 2:
        return "Etapa 2: Dados Adicionais";
      case 3:
        return "Etapa 3: Endereço";
      case 4:
        return "Etapa 4: Confirmar";
      case 5:
        return "Etapa 5: Cartão";
      case 6:
        return "Etapa 6: Documentos";
      default:
        return "";
    }
  };

  useEffect(() => {
    if (Number(verifyRegistration?.step) !== stepIndex) {
      setStepIndex(Number(verifyRegistration?.step) || 1);
    }
  }, [verifyRegistration?.step]);

  return (
    <TooltipProvider>
      <Dialog open={isOpen} onOpenChange={() => setModal(false)}>
        <DialogContent className="sm:max-w-[600px] max-h-[85vh] overflow-y-auto bg-slate-950 text-white border-slate-800 z-[100]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white">{getStepTitle()}</DialogTitle>
          </DialogHeader>

          <div className="my-4">
            <div className="w-full bg-slate-800 rounded-full !h-2.5 mb-6 progress-bar">
              <div
                className="progress-bar-fill h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="space-y-6 w-full">
              <Suspense fallback={<Loading />}>
                {stepIndex === 1 && (
                  <SimulateInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} mode="edit" />
                )}
                {stepIndex === 2 && (
                  <AdditionalDataInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} mode="edit" />
                )}
                {stepIndex === 3 && (
                  <AddressInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} mode="edit" />
                )}
                {stepIndex === 4 && (
                  <ConfirmationInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} mode="edit" />
                )}
                {stepIndex === 5 && (
                  <CreditInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} mode="edit" />
                )}
                {stepIndex === 6 && (
                  <DocumentsInfoStepLazy
                    setStepIndex={setStepIndex}
                    stepIndex={stepIndex}
                    mode="edit"
                    onClose={() => setModal(false)}
                  />
                )}
              </Suspense>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  );
}
