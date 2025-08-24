import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { AuthModelData } from "@/features/Auth/Model/AuthResponseModel";
import { VerifyRegistrationDataModel } from "@/Model/VerifyRegistrationModel";

interface AuthState {
  user: AuthModelData | null;
  isAuthenticated: boolean;
  verifyRegistration: VerifyRegistrationDataModel | null;
  idAbandonedCart: number | null;
  setUser: (user: AuthModelData) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setVerifyRegistration: (verifyRegistration: VerifyRegistrationDataModel) => void;
  setIdAbandonedCart: (idAbandonedCart: number) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      verifyRegistration: null,
      idAbandonedCart: null,
      setUser: (user) => set({ user }),
      setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setVerifyRegistration: (verifyRegistration) => set({ verifyRegistration }),
      setIdAbandonedCart: (idAbandonedCart) => set({ idAbandonedCart }),
      logout: () => {
        // Em desenvolvimento, remove o token do localStorage
        // Em produção, os cookies são gerenciados pelo backend
        const isDevelopment = import.meta.env.MODE === "development" || import.meta.env.MODE === "test";

        if (isDevelopment) {
          localStorage.removeItem("authToken");
        }

        set({ user: null, isAuthenticated: false, verifyRegistration: null, idAbandonedCart: null });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        verifyRegistration: state.verifyRegistration,
        idAbandonedCart: state.idAbandonedCart,
      }),
    },
  ),
);

export function useAuth() {
  const {
    user,
    verifyRegistration,
    idAbandonedCart,
    isAuthenticated,
    setUser,
    setVerifyRegistration,
    logout,
    setIsAuthenticated,
    setIdAbandonedCart,
  } = useAuthStore();

  return {
    user,
    isAuthenticated,
    verifyRegistration,
    idAbandonedCart,
    setUser,
    setVerifyRegistration,
    setIdAbandonedCart,
    logout,
    setIsAuthenticated,
  };
}
