import * as React from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const FloatingInput = ({
  ref,
  className,
  ...props
}: InputProps & { ref?: React.RefObject<HTMLInputElement | null> }) => {
  return <Input placeholder=" " className={cn("peer", className)} ref={ref} {...props} />;
};
FloatingInput.displayName = "FloatingInput";

const FloatingLabel = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Label> & { ref?: React.RefObject<React.ElementRef<typeof Label> | null> }) => {
  return (
    <Label
      className={cn(
        "peer-focus:secondary peer-focus:dark:secondary absolute rounded start-2 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform !bg-input px-2 text-sm text-gray-500 duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 peer-focus:left-2 dark:bg-gray-900 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 cursor-text",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
};
FloatingLabel.displayName = "FloatingLabel";

type FloatingLabelInputProps = InputProps & { label?: string };

const FloatingLabelInput = ({
  ref,
  id,
  label,
  ...props
}: React.PropsWithoutRef<FloatingLabelInputProps> & {
  ref?: React.RefObject<React.ElementRef<typeof FloatingInput> | null>;
}) => {
  return (
    <div className="relative">
      <FloatingInput ref={ref} id={id} {...props} />
      <FloatingLabel htmlFor={id}>{label}</FloatingLabel>
    </div>
  );
};
FloatingLabelInput.displayName = "FloatingLabelInput";

export { FloatingInput, FloatingLabel, FloatingLabelInput };
