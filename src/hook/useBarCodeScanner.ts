// src/hooks/useBarCodeScanner.ts
import { BrowserMultiFormatReader, Result } from "@zxing/library";
import { useCallback, useEffect, useRef, useState } from "react";

interface BarCodeScannerOptions {
  onSuccess: (code: string, rawResult: Result) => void;
  onError: (error: string) => void;
}

export function useBarCodeScanner({ onSuccess, onError }: BarCodeScannerOptions) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const readerRef = useRef<BrowserMultiFormatReader | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Inicializar o leitor ZXing
  useEffect(() => {
    readerRef.current = new BrowserMultiFormatReader();

    return () => {
      cleanup();
    };
  }, []);

  const checkCameraPermission = useCallback(async () => {
    try {
      const permission = await navigator.permissions.query({ name: "camera" as PermissionName });
      setHasPermission(permission.state === "granted");

      permission.onchange = () => {
        setHasPermission(permission.state === "granted");
      };
    } catch {
      // Fallback para navegadores que não suportam Permissions API
      setHasPermission(null);
    }
  }, []);

  const startScanning = useCallback(async () => {
    try {
      setIsScanning(true);
      setScanProgress(0);

      // Verificar permissão da câmera
      await checkCameraPermission();

      if (!readerRef.current || !videoRef.current) {
        throw new Error("Scanner não inicializado corretamente");
      }

      // Solicitar acesso à câmera (preferindo câmera traseira)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280, min: 640 },
          height: { ideal: 720, min: 480 },
        },
      });

      streamRef.current = stream;
      videoRef.current.srcObject = stream;

      // Aguardar o vídeo carregar
      await new Promise<void>((resolve) => {
        const video = videoRef.current;
        if (video) {
          video.onloadedmetadata = () => {
            video.play().then(() => resolve());
          };
        }
      });

      // Simular progresso visual
      let progress = 0;
      intervalRef.current = setInterval(() => {
        progress += 5;
        setScanProgress(Math.min(progress, 90));
      }, 200);

      // Iniciar detecção com ZXing
      await readerRef.current.decodeFromVideoDevice(
        null, // deviceId (null usa padrão)
        videoRef.current,
        (result, error) => {
          if (result) {
            console.log("✅ Código detectado:", result.getText());
            setScanProgress(100);

            // Limpar progresso e parar scanner
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }

            stopScanning();
            onSuccess(result.getText(), result);
          }

          if (error && error.name !== "NotFoundException") {
            console.warn("⚠️ Erro de detecção:", error);
          }
        },
      );
    } catch (error) {
      console.error("❌ Erro ao iniciar scanner:", error);
      setIsScanning(false);
      setScanProgress(0);

      if (error instanceof Error) {
        if (error.name === "NotAllowedError") {
          onError("Acesso à câmera negado. Permita o acesso e tente novamente.");
        } else if (error.name === "NotFoundError") {
          onError("Nenhuma câmera encontrada no dispositivo.");
        } else if (error.name === "NotSupportedError") {
          onError("Câmera não suportada neste navegador.");
        } else {
          onError(error.message || "Erro desconhecido ao acessar a câmera");
        }
      } else {
        onError("Erro desconhecido ao acessar a câmera");
      }
    }
  }, [onSuccess, onError, checkCameraPermission]);

  const stopScanning = useCallback(() => {
    setIsScanning(false);
    setScanProgress(0);

    // Parar o intervalo de progresso
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Parar o leitor ZXing
    if (readerRef.current) {
      try {
        readerRef.current.reset();
      } catch (error) {
        console.warn("Erro ao resetar leitor:", error);
      }
    }

    // Parar o stream da câmera
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
    }

    // Limpar o vídeo
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const cleanup = useCallback(() => {
    stopScanning();

    if (readerRef.current) {
      try {
        readerRef.current = null;
      } catch (error) {
        console.warn("Erro ao limpar leitor:", error);
      }
    }
  }, [stopScanning]);

  return {
    isScanning,
    scanProgress,
    hasPermission,
    videoRef,
    startScanning,
    stopScanning,
    cleanup,
  };
}
