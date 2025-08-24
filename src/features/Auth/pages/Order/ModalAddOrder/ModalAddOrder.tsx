import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaExclamation, FaInfoCircle, FaPercentage } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import { MdPayment } from "react-icons/md";

import InputForm from "@/components/InputForm/InputForm";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useSimulateHCred } from "@/features/Steps/hook/useSimulateHCred";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import { formatCurrency, parseCurrency } from "@/lib/formats";

import { defaultOrderValues, schemaValidationOrder, SchemaValidationOrderData } from "./Validation";

export default function ModalAddOrder() {
  const { dataSimulateHCred, mutateSimulateHCred, resetSimulateHCred } = useSimulateHCred();
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    getValues,
    reset,
  } = useForm<SchemaValidationOrderData>({
    resolver: zodResolver(schemaValidationOrder),
    defaultValues: defaultOrderValues,
  });
  const inputsFields: InputStepConfig[] = [
    {
      name: "loanAmount",
      placeholder: "Valor do Empréstimo Desejado",
      icon: <MdPayment className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
      format: formatCurrency,
    },
    {
      name: "selectedInstallment",
      placeholder: "Selecione as parcelas",
      icon: <FaPercentage className="text-blue-400" />,
      type: "radio",
    },
  ];

  useEffect(() => {
    if (dataSimulateHCred) {
      resetSimulateHCred();
    }
  }, []);

  function submit(data: SchemaValidationOrderData) {
    console.log(data);
  }

  function handleLoanAmount() {
    const value = watch("loanAmount");
    if (parseCurrency(value) === 0 || !value) {
      resetSimulateHCred();
      setValue("selectedInstallment", "");
      return;
    }

    mutateSimulateHCred(parseCurrency(value) || 0);
  }

  function handleReset() {
    reset(defaultOrderValues);
  }

  return (
    <DialogContent className="max-h-[85%] w-2xl !max-w-3xl overflow-y-auto">
      <DialogHeader className="border-b pb-3">
        <DialogTitle>Adicionar novo empréstimo</DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        {inputsFields.map((input) => (
          <React.Fragment key={input.name}>
            {input.type === "radio" ? (
              <div key={input.name} className="space-y-2">
                <div className="space-y-6">
                  <Alert className="block bg-blue-900/20 border-blue-700">
                    <div className="flex items-start gap-3">
                      <FaInfoCircle className="h-5 w-5 text-blue-400 mt-0.5" />
                      <div>
                        <AlertTitle className="text-white">Opções de Parcelamento</AlertTitle>
                        <AlertDescription className="text-blue-200">
                          <div className="flex flex-col gap-1 mt-2">
                            <div key={input.name} className="flex items-center gap-2">
                              {input.icon}
                              <span>
                                {input.name === "selectedInstallment" ? "Parcelamento" : ""}:{" "}
                                <strong>
                                  {watch("selectedInstallment")
                                    ? `${watch("selectedInstallment")}x`
                                    : "Não selecionado"}
                                </strong>
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <FaArrowTrendUp className="text-blue-400" />
                              <span>
                                Juros: <strong>2.99%</strong>
                              </span>
                            </div>
                          </div>
                        </AlertDescription>
                      </div>
                    </div>
                  </Alert>
                  <Controller
                    name="selectedInstallment"
                    control={control}
                    render={({ field }) => (
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className="grid gap-4 md:grid-cols-2"
                      >
                        {dataSimulateHCred?.data?.map((option) => (
                          <motion.div key={`installment-${option.prazo}`} whileHover={{ scale: 1.02 }}>
                            <label htmlFor={`installment-${option.prazo}`} className="block cursor-pointer">
                              <Card
                                className={`p-5 transition-all border-2 ${
                                  field.value === String(option.prazo)
                                    ? "border-blue-500 bg-blue-500/10 shadow-lg"
                                    : "border-gray-700 hover:border-gray-600 bg-gray-800"
                                }`}
                              >
                                <div className="flex flex-col space-y-3">
                                  <div className="flex items-center gap-3">
                                    <RadioGroupItem
                                      value={String(option.prazo)}
                                      id={`installment-${option.prazo}`}
                                      className="h-4 w-4 border-2 data-[state=checked]:border-blue-500"
                                    />
                                    <span className="text-base font-semibold">{option.prazo}x parcelas</span>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Parcela:</span>
                                      <span className="font-medium">{formatCurrency(option.parcela)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Total:</span>

                                      <div className="flex items-center gap-1.5">
                                        <span className="font-medium">{formatCurrency(option.limite)}</span>

                                        <TooltipProvider>
                                          <Tooltip delayDuration={200}>
                                            <TooltipTrigger asChild>
                                              <Button
                                                variant="ghost"
                                                className="!w-4.5 !h-4.5 !p-1.5 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors"
                                              >
                                                <FaExclamation className=" text-white !w-2 !h-2" />
                                              </Button>
                                            </TooltipTrigger>
                                            <TooltipContent className="bg-blue-900 border-blue-800 text-white py-2">
                                              <span className="font-medium text-xs">
                                                Custo Efetivo Total(CET): {""}
                                                {formatCurrency(
                                                  ((Number(option.limite) -
                                                    Number(parseCurrency(getValues("loanAmount") || ""))) /
                                                    1000) *
                                                    100,
                                                )}
                                                % (Valor Aproximado) referente ao empréstimo de{" "}
                                                {formatCurrency(getValues("loanAmount") || "0")}{" "}
                                              </span>
                                            </TooltipContent>
                                          </Tooltip>
                                        </TooltipProvider>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </Card>
                            </label>
                          </motion.div>
                        ))}
                      </RadioGroup>
                    )}
                  />
                </div>
              </div>
            ) : (
              <div className="w-full flex items-end justify-end flex-col gap-2">
                <div className={input.divClassName ?? "w-full"} key={`container-input-${input.name}`}>
                  <InputForm
                    key={`input-${input.name}`}
                    icon={input.icon}
                    errors={errors}
                    control={control}
                    name={input.name as any}
                    placeholder={input.placeholder}
                    format={input.format}
                    type={input.type}
                  />
                </div>

                <Button
                  className="bg-blue-700 text-white hover:bg-blue-800 transition-colors"
                  onClick={() => handleLoanAmount()}
                >
                  Verificar Parcelas
                </Button>
              </div>
            )}
          </React.Fragment>
        ))}

        <DialogFooter className="border-t pt-4 flex flex-col sm:flex-row sm:justify-end gap-2">
          <Button type="button" variant="outline" onClick={handleReset}>
            Resetar
          </Button>
          <Button type="submit" className="bg-blue-700 text-white hover:bg-blue-800 transition-colors">
            Adicionar
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
