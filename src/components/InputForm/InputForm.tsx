import React, { ComponentProps } from "react";
import { Control, Controller, ControllerRenderProps, FieldErrors, FieldValues, Path } from "react-hook-form";
import { twMerge } from "tailwind-merge";

import { FloatingInput, FloatingLabel } from "../ui/floating-label-input";

export type InputFormProps<T extends FieldValues> = {
  icon: React.ReactNode;
  errors: FieldErrors<T>;
  format?: (string: string) => string;
  control: Control<T, any>;
  name: Path<T>;
  required?: boolean;
  onChangeValue?: (value: string) => void;
} & ComponentProps<"input">;

export default function InputForm<T extends FieldValues>({
  icon,
  errors,
  name,
  control,
  placeholder,
  format,
  type,
  required = false,
  value,
  onChangeValue,
  disabled = false,
  className,
}: InputFormProps<T>) {
  return (
    <div className="flex flex-col gap-1 relative">
      <div className="relative">
        {icon}
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <>
              <FloatingInput
                id={`floating-customize-${placeholder}`}
                value={value || (format && field.value ? format(field.value.toString()) : field.value || "")}
                onChange={(e) => handleOnChange(e.target.value, field)}
                type={type}
                required={required}
                className={twMerge(
                  "w-full h-11 pl-12 pr-4 py-3 rounded-lg border !bg-input border-border text-foreground placeholder:text-muted-foreground transition-all outline-none",
                  className,
                )}
                disabled={disabled}
              />
              <FloatingLabel htmlFor={`floating-customize-${placeholder}`}>{placeholder}</FloatingLabel>
            </>
          )}
        />
      </div>

      {errors?.[`${name}`] && <p className="text-destructive text-sm mt-1">{String(errors[`${name}`]?.message)}</p>}
    </div>
  );

  function handleOnChange(value: string, field: ControllerRenderProps<T, Path<T> & (string | undefined)>) {
    if (onChangeValue) {
      const valueChange = format ? format(value) : value;
      onChangeValue(valueChange);
      return valueChange;
    } else {
      field.onChange(format ? format(value) : value);
    }
  }
}
