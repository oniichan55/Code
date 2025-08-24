// src/features/Auth/pages/BillPayment/components/ScannerCard.tsx
import { AlertCircle, Camera, CheckCircle, Shield } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// 🔥 IMPORTS CORRETOS BASEADO NA ESTRUTURA REAL
import { useBarCodeScanner } from "@/hook/useBarCodeScanner";
import { cn } from "@/lib/utils";
import { formatCurrency, formatDate, parseBoletoBarcode } from "@/utils/boletoParser";

import { ScannerModal } from "./ScannerModal";

interface ScannerCardProps {
  onScanSuccess: (code: string, boletoData?: any) => void;
  disabled?: boolean;
  simplified?: boolean;
}

export function ScannerCard({ onScanSuccess, disabled = false, simplified = false }: ScannerCardProps) {
  const [scanResult, setScanResult] = useState<"success" | "error" | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [animateSuccess, setAnimateSuccess] = useState(false);
  const [lastScannedData, setLastScannedData] = useState<any>(null);

  const { isScanning, scanProgress, hasPermission, videoRef, startScanning, stopScanning, cleanup } = useBarCodeScanner(
    {
      onSuccess: (code) => {
        console.log("📊 Código detectado:", code);

        const boletoData = parseBoletoBarcode(code);

        if (boletoData.isValid) {
          console.log("✅ Boleto válido:", boletoData);
          setLastScannedData(boletoData);
          setScanResult("success");
          setShowModal(false);
          onScanSuccess(code, boletoData);
        } else {
          console.error("❌ Boleto inválido:", boletoData.errors);
          setScanResult("error");
          setShowModal(false);
        }

        setTimeout(() => {
          setScanResult(null);
          setLastScannedData(null);
        }, 5000);
      },
      onError: (error) => {
        console.error("❌ Erro no scanner:", error);
        setScanResult("error");
        setShowModal(false);

        setTimeout(() => {
          setScanResult(null);
        }, 5000);
      },
    },
  );

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  useEffect(() => {
    if (scanResult === "success") {
      const timer1 = setTimeout(() => setAnimateSuccess(true), 0);
      const timer2 = setTimeout(() => setAnimateSuccess(false), 1000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [scanResult]);

  const handleScanClick = async () => {
    if (disabled) return;

    setShowModal(true);
    setScanResult(null);
    setLastScannedData(null);

    setTimeout(() => {
      startScanning();
    }, 300);
  };

  const handleCloseModal = () => {
    stopScanning();
    setShowModal(false);
  };

  const getButtonContent = () => {
    if (scanResult === "success") {
      return (
        <>
          <CheckCircle className="h-6 w-6 mr-3" />
          Código Detectado!
        </>
      );
    }

    if (scanResult === "error") {
      return (
        <>
          <AlertCircle className="h-6 w-6 mr-3" />
          Tentar Novamente
        </>
      );
    }

    return (
      <>
        <Camera className="h-6 w-6 mr-3" />
        {simplified ? "Escanear" : "Abrir Scanner"}
      </>
    );
  };

  const getButtonStyles = () => {
    if (scanResult === "success") {
      return "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white";
    }

    if (scanResult === "error") {
      return "bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white";
    }

    return "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl";
  };

  return (
    <>
      {simplified ? (
        // Versão simplificada para o novo layout
        <div className="relative">
          <Button
            onClick={handleScanClick}
            disabled={disabled}
            size="lg"
            className={cn(
              "w-full h-14 relative overflow-hidden border-0",
              "transition-all duration-300 font-semibold",
              "hover:scale-[1.02] active:scale-[0.98]",
              getButtonStyles(),
              disabled && "cursor-not-allowed opacity-50",
            )}
          >
            {getButtonContent()}
          </Button>

          {hasPermission === false && (
            <div className="mt-2 flex items-center justify-center gap-2 text-sm text-amber-600">
              <Shield className="h-4 w-4" />
              <span>Permissão de câmera necessária</span>
            </div>
          )}

          {scanResult === "error" && (
            <div className="mt-2 text-center text-sm text-red-600">Erro ao ler o código. Tente novamente.</div>
          )}
        </div>
      ) : (
        // Versão completa original
        <Card
          className={cn(
            "bg-gradient-card border-0 shadow-card transition-all duration-500",
            animateSuccess && "ring-2 ring-green-400/50 shadow-green-500/25",
            disabled && "opacity-60",
          )}
        >
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-lg">
              <div
                className={cn(
                  "p-2 rounded-lg transition-all duration-300",
                  scanResult === "success" ? "bg-green-500/10" : "bg-blue-500/10",
                )}
              >
                <Camera
                  className={cn(
                    "h-5 w-5 transition-colors duration-300",
                    scanResult === "success" ? "text-green-500" : "text-blue-600",
                  )}
                />
              </div>
              Scanner com ZXing
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="relative">
              <Button
                onClick={handleScanClick}
                disabled={disabled}
                size="lg"
                className={cn(
                  "w-full h-16 relative overflow-hidden border-0",
                  "transition-all duration-300 font-semibold",
                  "hover:scale-[1.02] active:scale-[0.98]",
                  getButtonStyles(),
                  disabled && "cursor-not-allowed opacity-50",
                )}
              >
                {getButtonContent()}
              </Button>

              {hasPermission === false && (
                <div className="mt-2 flex items-center gap-2 text-sm text-amber-600">
                  <Shield className="h-4 w-4" />
                  <span>Permissão de câmera necessária</span>
                </div>
              )}
            </div>

            {lastScannedData && scanResult === "success" && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
                <h4 className="font-medium text-green-800">✅ Boleto Detectado</h4>
                <div className="text-sm text-green-700 space-y-1">
                  <p>
                    <strong>Valor:</strong> {formatCurrency(lastScannedData.amount)}
                  </p>
                  {lastScannedData.dueDate && (
                    <p>
                      <strong>Vencimento:</strong> {formatDate(lastScannedData.dueDate)}
                    </p>
                  )}
                  {lastScannedData.recipientName && (
                    <p>
                      <strong>Banco:</strong> {lastScannedData.recipientName}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="text-center space-y-2">
              <span
                className={cn(
                  "text-sm leading-relaxed transition-colors duration-300",
                  scanResult === "error" ? "text-red-600" : "text-muted-foreground",
                )}
              >
                {scanResult === "error"
                  ? "Erro ao ler o código. Verifique se é um boleto válido e tente novamente."
                  : scanResult === "success"
                    ? "Código escaneado e interpretado com sucesso! 🎉"
                    : "Clique para abrir a câmera e escanear códigos de barras de boletos"}
              </span>

              {!scanResult && (
                <div className="text-xs text-muted-foreground/80 space-y-1">
                  <p>🔍 Detecção automática com ZXing</p>
                  <p>📱 Funciona com códigos de barras e QR codes</p>
                  <p>💡 Mantenha boa iluminação</p>
                </div>
              )}

              {/* Botão de teste para desenvolvimento */}
              <div className="pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const testBarcode = "34191790010104351004791020150008291070026000";
                    console.log("🧪 Testando com código simulado:", testBarcode);
                    const boletoData = parseBoletoBarcode(testBarcode);
                    if (boletoData.isValid) {
                      setLastScannedData(boletoData);
                      setScanResult("success");
                      onScanSuccess(testBarcode, boletoData);
                    }
                  }}
                  disabled={disabled}
                >
                  🧪 Testar com Boleto Simulado
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <ScannerModal
        isOpen={showModal}
        onClose={handleCloseModal}
        videoRef={videoRef}
        scanProgress={scanProgress}
        isScanning={isScanning}
        onRetry={() => startScanning()}
        hasPermission={hasPermission}
      />
    </>
  );
}
