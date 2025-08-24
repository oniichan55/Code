import { Camera } from "lucide-react"; // Adicionando ícone X para fechar
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface CameraPhotoProps {
  onPhotoTaken: (photo: string) => void;
}

export function CameraPhoto({ onPhotoTaken }: CameraPhotoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null); // Para guardar a referência do stream e poder pará-lo
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null); // Para saber o status da permissão
  const [error, setError] = useState<string | null>(null); // Para exibir erros

  // Função para iniciar a câmera
  const startCamera = useCallback(async () => {
    setError(null); // Limpa erros anteriores
    setHasPermission(null); // Reseta estado de permissão
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream; // Guarda o stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play(); // Garante que o vídeo comece a tocar
      }
      setHasPermission(true);
    } catch (err) {
      console.error("Erro ao acessar a webcam:", err);
      if (err instanceof Error) {
        if (err.name === "NotAllowedError") {
          setError("Permissão para acessar a câmera negada.");
        } else if (err.name === "NotFoundError") {
          setError("Nenhuma câmera encontrada.");
        } else {
          setError("Erro ao acessar a câmera. Tente novamente.");
        }
      } else {
        setError("Ocorreu um erro desconhecido.");
      }
      setHasPermission(false);
      stopCamera(); // Garante que qualquer stream parcial seja parado
    }
  }, []); // Sem dependências, pois usa refs

  // Função para parar a câmera
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null; // Limpa o source do video
    }
    setHasPermission(null); // Reseta estado ao parar
  }, []);

  // Controla o estado do Popover
  const handleOpenChange = (open: boolean) => {
    setIsPopoverOpen(open);
    if (open) {
      startCamera(); // Inicia a câmera quando abre
    } else {
      stopCamera(); // Para a câmera quando fecha
    }
  };

  // Tira a foto
  const takePhoto = () => {
    const video = videoRef.current;

    // Verifica se o vídeo existe e está pronto
    if (!video || video.readyState < video.HAVE_METADATA || video.videoWidth === 0) {
      console.error("Vídeo não está pronto ou não encontrado.");
      setError("Câmera não está pronta. Aguarde um instante.");
      return;
    }

    // Cria um canvas temporário para desenhar a imagem
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      console.error("Não foi possível obter o contexto 2D do canvas.");
      setError("Erro ao processar a imagem.");
      return;
    }

    try {
      // Desenha o frame atual do vídeo no canvas
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Obtém a imagem em base64
      const dataUrl = canvas.toDataURL("image/png"); // Ou image/jpeg
      onPhotoTaken(dataUrl);
      handleOpenChange(false);
    } catch (drawError) {
      console.error("Erro ao desenhar imagem no canvas:", drawError);
      setError("Não foi possível capturar a imagem.");
    }
  };

  // Limpa a câmera ao desmontar o componente
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return (
    <Popover open={isPopoverOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" type="button">
          <Camera className="h-4 w-4" />
          <span className="sr-only">Abrir Câmera</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 bg-slate-900 border-slate-700">
        <div className="relative space-y-4 pb-2">
          {/* Overlay para feedback */}
          {hasPermission === false && (
            <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white p-4 z-10">
              <p className="text-center text-sm mb-2">{error || "Não foi possível acessar a câmera."}</p>
              <Button variant="secondary" size="sm" onClick={startCamera}>
                Tentar Novamente
              </Button>
            </div>
          )}
          {hasPermission === null && !error && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white z-10">
              <p>Aguardando permissão...</p>
            </div>
          )}

          {/* Elemento de vídeo */}
          <video
            ref={videoRef}
            autoPlay
            playsInline // Importante para mobile
            muted // Necessário para autoplay em muitos navegadores
            className={`w-full h-auto max-w-[300px] md:max-w-[400px] ${hasPermission !== true ? "invisible" : ""}`} // Esconde se não tiver permissão
            onLoadedMetadata={() => setError(null)} // Limpa erro se carregar metadados
          />

          {/* Controles dentro do Popover */}
          {hasPermission === true && (
            <div className="flex gap-2 px-2">
              <Button onClick={takePhoto} type="button" variant="destructive" className="w-full">
                <Camera className="h-4 w-4 mr-1" /> Capturar
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
