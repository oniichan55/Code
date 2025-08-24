import { X } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

interface ScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  // Mantive as outras props caso você precise delas para a lógica de erro/permissão
  scanProgress: number;
  isScanning: boolean;
  hasPermission: boolean | null;
  onRetry: () => void;
}

export function ScannerModal({
  isOpen,
  onClose,
  videoRef,
  scanProgress,
  isScanning,
  hasPermission,
  onRetry,
}: ScannerModalProps) {
  useEffect(() => {
    // Lógica para travar o scroll e a orientação da tela
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (window.screen && "orientation" in window.screen) {
        try {
          (window.screen.orientation as any).lock?.("portrait");
        } catch {
          console.log("Bloqueio de orientação não suportado");
        }
      }
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    // Container principal que ocupa a tela inteira
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      {/* Câmera como fundo em tela cheia */}
      <video ref={videoRef} className="absolute top-0 left-0 w-full h-full object-cover" playsInline muted />

      {/* Guia de Foco Vertical (Estilo PicPay) */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[75%] h-[50%] rounded-3xl bg-white/5 border border-white/10 pointer-events-none">
        {/* Este é o overlay semi-transparente que serve como guia */}
      </div>

      {/* Botão de Fechar discreto no canto */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="absolute top-6 right-6 h-10 w-10 p-0 text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full"
      >
        <X className="h-5 w-5" />
      </Button>

      {/* Mensagem de status (carregando, permissão, etc.) */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center text-white bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
        {hasPermission === false ? (
          <div className="flex flex-col items-center gap-2">
            <span>Permissão de câmera necessária</span>
            <Button onClick={onRetry} size="sm">
              Tentar Novamente
            </Button>
          </div>
        ) : !isScanning ? (
          <span>Iniciando câmera...</span>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span>Aponte para o código de barras</span>
            {scanProgress > 0 && (
              <div className="w-32 bg-white/20 rounded-full h-2">
                <div
                  className="bg-white h-2 rounded-full transition-all duration-300"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
