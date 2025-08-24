import { FaCreditCard, FaKey, FaSignOutAlt, FaUser } from "react-icons/fa";

import { SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { SidebarItem } from "@/features/Auth/components/SidebarItem/SidebarItem";
import { useAuth } from "@/provider/AuthProvider";
import { useModalLoanStore } from "@/provider/ModalLoanProvider";

export function SidebarAuthDesktop() {
  const { user } = useAuth();
  const { setIsOpenUserProfile, setModal, setIsOpenResetPasswordModal } = useModalLoanStore();

  return (
    <SheetContent
      className="h-full bg-gradient-to-b from-zinc-900 to-black p-6 overflow-y-auto right-0"
      data-testid="sidebar-auth-desktop"
    >
      <div className="flex flex-col h-full gap-8">
        <SheetDescription className="hidden"></SheetDescription>
        {/* Header com Avatar */}
        <SheetHeader className="flex flex-col items-center gap-4">
          <SheetTitle className="h-28 w-28 rounded-full border-2 border-white overflow-hidden shadow-md">
            <img src="/logo.png" alt="Avatar do usuário" className="w-full h-full object-cover" />
          </SheetTitle>

          <div className="text-center">
            <h2 className="text-white text-2xl font-semibold">{user?.fullname}</h2>
            <p className="text-sm text-gray-400">@{user?.username}</p>

            <div className="px-2 py-1 flex items-center justify-center gap-2 bg-green-500 rounded-full mt-2">
              <span className="text-xs text-white">Conta verificada</span>
            </div>
          </div>
        </SheetHeader>

        {/* Seção de Menu */}
        <section className="flex flex-col gap-4 h-auto">
          <div className="w-full">
            <h3 className="text-white text-lg font-bold mb-1">Minha conta</h3>
            <div className="bg-[var(--color-sidebar-card)] rounded-xl overflow-hidden">
              <SidebarItem icon={FaUser} label="Dados pessoais" onClick={() => setModal(true)} />
              <SidebarItem icon={FaKey} label="Redefinir senha" onClick={() => setIsOpenResetPasswordModal(true)} />
              <SidebarItem icon={FaCreditCard} label="Pagar Cartão" onClick={() => setModal(true)} />
            </div>
          </div>

          {/* Divisor visual */}
          <div className="w-full h-px bg-[var(--color-sidebar-divider)] my-1" />

          {/* Sair */}
          <div className="w-full">
            <h3 className="text-white text-lg font-bold mb-1">Sessão</h3>
            <div className="bg-[var(--color-sidebar-card)] rounded-xl overflow-hidden">
              <SidebarItem icon={FaSignOutAlt} label="Fechar sessão" onClick={() => setIsOpenUserProfile(false)} />
            </div>
          </div>
        </section>
      </div>
    </SheetContent>
  );
}
