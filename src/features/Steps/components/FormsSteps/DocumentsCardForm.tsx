// No componente DocumentsCardForm.tsx
import { memo } from "react";

import { Loading } from "@/components/Loading/Loading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useLoading } from "@/hook/useLoading";

import { DocumentsCardFormType } from "./DocumentsForm";

interface DocumentsCardFormProps {
  fields: DocumentsCardFormType[];
}

export const DocumentsCardForm = memo(function DocumentsCardFormComponent({ fields }: DocumentsCardFormProps) {
  const { isLoading } = useLoading();

  return (
    <>
      {fields.map((field) => (
        <Card className="bg-slate-900 border-slate-700" key={field.id}>
          {isLoading && <Loading />}
          <CardContent className="flex flex-col gap-4 px-4 py-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="bg-slate-800 rounded-full p-2">{field.icon}</div>
              <div className="flex-1">
                <h3 className="font-medium text-white">{field.titleCard}</h3>
                <p className="text-sm text-slate-400">{field.subTitleCard}</p>
              </div>
              {/* Substituindo Popover por Dialog */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                  >
                    {field.popoverIcon} {field.popoverTriggerTitle}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[390px] bg-slate-900 border-slate-700 z-[1000]">
                  <DialogHeader>
                    <DialogTitle>{field.titleCard}</DialogTitle> {/* Ou um título específico para o dialog */}
                  </DialogHeader>
                  <div className="grid gap-3">
                    {field.popoverContent.map((content) => (
                      <div key={content.id}>{content.popoverContent}</div>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
});
