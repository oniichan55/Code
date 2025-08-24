import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button"; // Import Button
import { DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";

import { defaultValuesFilter, SchemaValidationFilter, schemaValidationFilter } from "./Validation";

interface ModalFilterOrderProps {
  onSubmitFilters: (data: SchemaValidationFilter) => void;
}

export default function ModalFilterOrder({ onSubmitFilters }: ModalFilterOrderProps) {
  const form = useForm<SchemaValidationFilter>({
    resolver: zodResolver(schemaValidationFilter),
    defaultValues: defaultValuesFilter,
  });
  const { control, handleSubmit, reset } = form;
  const inputsForm: InputStepConfig[] = [
    {
      name: "status",
      placeholder: "Status do empréstimo",
      divClassName: "col-span-2 flex flex-col gap-3",
      customComponent: (
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <SelectTrigger className="w-full !h-full pr-4 py-3 rounded-lg border bg-zinc-900 border-zinc-700 !text-gray-200 transition-all outline-none">
                <SelectValue
                  placeholder={
                    <div className="flex items-center gap-4">
                      <span>Status</span>
                    </div>
                  }
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem className="flex items-center gap-2" value="Ativo">
                  <span className="text-green-500">Ativo</span>
                </SelectItem>
                <SelectItem className="flex items-center gap-2" value="Pago">
                  <span className="text-blue-500">Pago</span>
                </SelectItem>
                <SelectItem className="flex items-center gap-2" value="Em Atraso">
                  <span className="text-red-500">Em Atraso</span>
                </SelectItem>
              </SelectContent>
            </Select>
          )}
        />
      ),
    },
  ];

  function handleReset() {
    reset(defaultValuesFilter);
  }

  return (
    <DialogContent className="h-screen w-[65%] md:w-[30%] right-0 left-auto flex flex-col translate-x-0">
      <DialogHeader className="flex flex-row items-center justify-start border-b pb-3">
        <DialogTitle>Filters</DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit(onSubmitFilters)} className="h-full flex flex-col justify-between py-1">
        <div className="grid grid-cols-1 gap-4">
          {inputsForm.map((input) => (
            <div className={input.divClassName ?? ""} key={`container-input-${input.name}`}>
              <Label htmlFor={input.name} className="text-sm md:text-base font-bold">
                {input.placeholder}
              </Label>
              {input.customComponent}
            </div>
          ))}
        </div>

        <DialogFooter className="border-t pt-4 flex flex-col sm:flex-row sm:justify-end gap-2 mt-auto">
          <Button type="button" variant="outline" onClick={handleReset}>
            Resetar
          </Button>
          <Button type="submit" className="bg-blue-700 text-white hover:bg-blue-800 transition-colors">
            Aplicar Filtros
          </Button>
        </DialogFooter>
      </form>

      {/* Example using DialogClose if needed, often handled by clicking outside or an explicit X button */}
      {/* <DialogClose asChild>
         <Button type="button" variant="ghost" className="absolute top-4 right-4">
           <X className="h-4 w-4" />
         </Button>
       </DialogClose> */}
    </DialogContent>
  );
}
