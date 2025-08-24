import { BrowserMultiFormatReader } from "@zxing/browser";
import { Camera, Type, X, Zap } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface BarcodeScannerProps {
  onBarcodeDetected: (barcode: string) => void;
  onClose: () => void;
  onBack: () => void;
}

export function BarcodeScanner({ onBarcodeDetected, onClose, onBack }: BarcodeScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reader, setReader] = useState<BrowserMultiFormatReader | null>(null);
  const [scanMode, setScanMode] = useState<"camera" | "manual">("camera");
  const [manualInput, setManualInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (scanMode === "camera") {
      startCamera();
    } else {
      stopCamera();
    }

    return () => stopCamera();
  }, [scanMode]);

  const startCamera = async () => {
    try {
      setError(null);
      const codeReader = new BrowserMultiFormatReader();
      setReader(codeReader);

      if (videoRef.current) {
        await codeReader.decodeFromVideoDevice(undefined, videoRef.current, (result) => {
          if (result) {
            onBarcodeDetected(result.getText());
          }
        });
      }
    } catch (err) {
      setError("Erro ao acessar a câmera. Verifique as permissões.");
      console.error("Camera error:", err);
    }
  };

  const stopCamera = () => {
    if (reader) {
      try {
        if (videoRef.current && videoRef.current.srcObject) {
          const stream = videoRef.current.srcObject as MediaStream;
          stream.getTracks().forEach((track) => track.stop());
          videoRef.current.srcObject = null;
        }
      } catch (err) {
        console.error("Error stopping camera:", err);
      }
      setReader(null);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualInput.trim()) {
      onBarcodeDetected(manualInput.trim());
    }
  };

  const handleQuickTest = () => {
    const testBarcode = "34191790010104351004791020150008291070026000";
    setManualInput(testBarcode);
    onBarcodeDetected(testBarcode);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Scanner de Código</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-4 space-y-4">
          <div className="flex space-x-2">
            <Button
              variant={scanMode === "camera" ? "default" : "outline"}
              onClick={() => setScanMode("camera")}
              className="flex-1"
            >
              <Camera className="h-4 w-4 mr-2" />
              Câmera
            </Button>
            <Button
              variant={scanMode === "manual" ? "default" : "outline"}
              onClick={() => setScanMode("manual")}
              className="flex-1"
            >
              <Type className="h-4 w-4 mr-2" />
              Manual
            </Button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {scanMode === "camera" && (
            <div className="space-y-4">
              <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-video">
                <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="border-2 border-blue-500 w-64 h-32 rounded-lg relative">
                    <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-blue-500 rounded-tl-lg"></div>
                    <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-blue-500 rounded-tr-lg"></div>
                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-blue-500 rounded-bl-lg"></div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-blue-500 rounded-br-lg"></div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-white text-sm bg-black bg-opacity-50 px-2 py-1 rounded">
                        Posicione o código de barras aqui
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-center text-sm text-gray-600">Mantenha o código de barras dentro da área destacada</p>
            </div>
          )}

          {scanMode === "manual" && (
            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Linha Digitável do Boleto</label>
                <Input
                  type="text"
                  value={manualInput}
                  onChange={(e) => setManualInput(e.target.value)}
                  placeholder="Digite ou cole a linha digitável aqui..."
                  className="font-mono text-sm"
                  maxLength={54}
                />
                <p className="text-xs text-gray-500 mt-1">47 ou 48 dígitos (apenas números)</p>
              </div>

              <div className="flex space-x-3">
                <Button type="submit" className="flex-1" disabled={!manualInput.trim()}>
                  Processar Código
                </Button>
                <Button type="button" variant="outline" onClick={handleQuickTest} className="px-3" title="Teste rápido">
                  <Zap className="h-4 w-4" />
                </Button>
              </div>
            </form>
          )}

          <div className="pt-4 border-t">
            <Button variant="outline" onClick={onBack} className="w-full">
              Voltar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
