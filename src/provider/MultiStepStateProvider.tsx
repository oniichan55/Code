import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { defaultValuesFormDataRegister, FormDataRegister } from "@/features/Steps/Validations/ValidationRegister";
import { verifyAttributes } from "@/lib/utils";

export type StepKeyProps = (keyof FormDataRegister)[];

export interface FormDataRegisterWithStep extends FormDataRegister {
  step: number;
}

export interface MultiStepStateStore {
  formData: FormDataRegisterWithStep;
  setFormData: (data: FormDataRegisterWithStep) => void;
  updateFormData: (partialData: Partial<FormDataRegisterWithStep>) => void;
  getFormDataSlice: <K extends keyof FormDataRegisterWithStep>(keys: K[]) => Pick<FormDataRegisterWithStep, K>; // Função seletora (opcional)
  verifyAbandonedCart: () => boolean;
}

export const initialFormData = {
  ...defaultValuesFormDataRegister,
  step: 0,
};

export const useMultiStepStateStore = create<MultiStepStateStore>()(
  persist(
    (set, get) => ({
      formData: initialFormData,
      setFormData: (data) => set({ formData: data }),
      updateFormData: (partialData: Partial<FormDataRegisterWithStep>) => {
        set((state) => ({
          formData: {
            ...state.formData,
            ...partialData,
          },
        }));
      },
      getFormDataSlice: <K extends keyof FormDataRegisterWithStep>(keys: K[]) =>
        Object.fromEntries(Object.entries(get().formData).filter(([key]) => keys.includes(key as K))) as Pick<
          FormDataRegisterWithStep,
          K
        >,
      verifyAbandonedCart: () => {
        const { formData } = get();

        if (!verifyAttributes(formData, Object.keys(formData))) {
          return true;
        }
        return false;
      },
    }),
    {
      name: "form-data",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        formData: state.formData,
      }),
    },
  ),
);
