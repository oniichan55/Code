import { create } from "zustand";

interface ModalLoanStore {
  modal: boolean;
  setModal: (modal: boolean) => void;
  isOpenSidebar: boolean;
  setIsOpenSidebar: (isOpenSidebar: boolean) => void;
  isOpenUserProfile: boolean;
  setIsOpenUserProfile: (isOpenUserProfile: boolean) => void;
  isOpenResetPasswordModal: boolean;
  setIsOpenResetPasswordModal: (isOpenResetPasswordModal: boolean) => void;
}

export const useModalLoanStore = create<ModalLoanStore>((set) => ({
  modal: false,
  setModal: (modal) => set({ modal }),
  isOpenSidebar: false,
  setIsOpenSidebar: (isOpenSidebar) => set({ isOpenSidebar }),
  isOpenUserProfile: false,
  setIsOpenUserProfile: (isOpenUserProfile) => set({ isOpenUserProfile }),
  isOpenResetPasswordModal: false,
  setIsOpenResetPasswordModal: (isOpenResetPasswordModal) => set({ isOpenResetPasswordModal }),
}));

export const initialValueModalStore = useModalLoanStore.getState();
