import { z } from "zod";

export const schemaValidationResetPasswordConfirm = z.object({
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
});

export const defaultValuesFormDataResetPasswordConfirm = {
  password: "",
  confirmPassword: "",
};

export type FormDataResetPasswordConfirm = z.infer<typeof schemaValidationResetPasswordConfirm>;
