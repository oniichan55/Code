import { Camera } from "lucide-react";
import { memo } from "react";

import { Label } from "@/components/ui/label";
import { DocumentsInfoData } from "@/features/Steps/Validations/DocumentsInfoValidation";

import { CameraPhoto } from "../CameraPhoto/CameraPhoto";

interface RenderUploadAreaProps {
  id: keyof DocumentsInfoData;
  label: string;
  handleFileUploadClick: (id: keyof DocumentsInfoData) => void;
  handlePreviewFile: (id: keyof DocumentsInfoData, e: React.ChangeEvent<HTMLInputElement>) => void;
  handlePhotoTaken: (id: keyof DocumentsInfoData, photo: string) => void;
  previews: {
    [key: string]: string;
  };
}

const RenderUploadArea = memo(function ({
  id,
  label,
  handleFileUploadClick,
  handlePreviewFile,
  handlePhotoTaken,
  previews,
}: RenderUploadAreaProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={id} className="text-white text-xs">
          {label}
        </Label>
        <CameraPhoto onPhotoTaken={(photo: string) => handlePhotoTaken(id, photo)} />
      </div>
      <div
        className={`border border-dashed border-slate-700 rounded-md p-4 text-center hover:bg-slate-800 transition-colors cursor-pointer`}
        onClick={() => handleFileUploadClick(id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleFileUploadClick(id);
        }}
      >
        <input
          id={id}
          type="file"
          accept="image/png, image/jpeg, image/webp"
          className="hidden"
          onChange={(e) => handlePreviewFile(id, e)}
        />
        {!previews[id] ? (
          <>
            <Camera className="h-8 w-8 mx-auto text-slate-500 mb-2" />
            <p className="text-xs text-slate-400">Clique para enviar</p>
          </>
        ) : (
          <img src={previews[id]} alt={`Pré-visualização ${label}`} className="w-full h-14 rounded-md object-contain" />
        )}
      </div>
    </div>
  );
});

export default RenderUploadArea;
