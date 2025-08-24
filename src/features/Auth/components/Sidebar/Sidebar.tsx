import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  ScanLine,
  ShoppingCart,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

import { useLogoutAuth } from "@/features/Steps/hook/useLogoutAuth";
import { cn } from "@/lib/utils";
import { useAuth } from "@/provider/AuthProvider";
import { useModalLoanStore } from "@/provider/ModalLoanProvider";
import { initialFormData, useMultiStepStateStore } from "@/provider/MultiStepStateProvider";

import LogoSecBank from "../../../../components/LogoSecBank/LogoSecBank";

type SidebarLink = {
  icon: React.ElementType;
  label: string;
  path: string;
};

const sidebarLinks: SidebarLink[] = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/auth/dashboard",
  },
  {
    icon: CreditCard,
    label: "Empréstimos",
    path: "/auth/order",
  },
  {
    icon: ScanLine,
    label: "Pagamento de Boleto",
    path: "/auth/bill-payment",
  },
  {
    icon: ShoppingCart,
    label: "Carrinhos abandonados",
    path: "/auth/abandoned-cart",
  },
];

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { setIsOpenSidebar, isOpenSidebar, isOpenUserProfile } = useModalLoanStore();
  const { updateFormData } = useMultiStepStateStore();
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const { mutateLogout, isLoadingLogout } = useLogoutAuth();
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Espere a autenticação ser inicializada para evitar redirecionamentos prematuros
    // if (!authInitialized) return;

    if (!isLoadingLogout && user === null) {
      // Se o usuário se tornou null (após logout, por exemplo)
      navigate("/", { replace: true });
    }
  }, [user, isLoadingLogout]);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const openMobileSidebar = () => {
    setIsOpenSidebar(true);
  };

  const closeMobileSidebar = () => {
    setIsOpenSidebar(false);
  };

  async function handleLogout() {
    try {
      logout();
      updateFormData(initialFormData);

      await mutateLogout();
    } catch (error) {
      console.error("Error during logout:", error);
      window.location.href = "/";
    }
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpenSidebar && sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        closeMobileSidebar();
      }
    };

    if (isOpenSidebar) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpenSidebar, sidebarRef]);

  return (
    <>
      {/* Mobile overlay */}
      <div
        onClick={closeMobileSidebar}
        className={cn(
          "fixed inset-0 bg-black/50 z-30 transition-opacity lg:hidden",
          isOpenSidebar ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        aria-hidden={!isOpenSidebar}
      />

      {/* Sidebar container */}
      <div
        ref={sidebarRef}
        id="sidebar-navigation"
        data-testid="sidebar-navigation"
        aria-expanded={isOpenSidebar}
        aria-controls="sidebar-navigation"
        className={cn(
          "h-screen flex flex-col transition-all duration-300 ease-in-out border-r border-border fixed lg:relative bg-sidebar text-sidebar-foreground z-40",
          collapsed ? "lg:w-16" : "lg:w-[272px]",
          isOpenSidebar ? "w-56 left-0" : "-left-56 lg:left-0",
        )}
      >
        <div className="h-[80%] md:h-full flex flex-col">
          <div className="p-4 flex items-center justify-between lg:hidden">
            <div className="flex items-center gap-2">
              <LogoSecBank classNameText="text-2xl font-semibold" className="mb-0" isShowImg={false} />
            </div>
            <button
              onClick={closeMobileSidebar}
              className="p-1 rounded-full bg-sidebar-accent hover:bg-sidebar-accent/80 text-sidebar-foreground transition-colors cursor-pointer"
              type="button"
              aria-label="Fechar menu"
              data-testid="close-sidebar-mobile"
            >
              <X size={16} />
            </button>
          </div>

          {/* Desktop Header with Collapse Button */}
          <div className="p-4 items-center justify-end lg:flex lg:justify-between hidden">
            <div className="flex items-center">
              {collapsed && (
                <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center mr-2">
                  <span className="text-lg font-bold text-primary-foreground">S</span>
                </div>
              )}
              {!collapsed && <LogoSecBank classNameText="text-3xl font-semibold" className="mb-0" isShowImg={false} />}
            </div>
            <button
              onClick={toggleSidebar}
              className="p-1 rounded-full bg-sidebar-accent hover:bg-sidebar-accent/80 text-sidebar-foreground transition-colors cursor-pointer"
              type="button"
              data-testid="toggle-sidebar"
              aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
            >
              {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>

          <div className="overflow-y-auto scrollbar-none px-2 pt-4">
            <nav className="space-y-1" aria-label="Main navigation">
              {sidebarLinks.map((link) => {
                const isActive = location.pathname === link.path;
                const Icon = link.icon;

                return (
                  <Link
                    key={link.label}
                    to={link.path}
                    className={cn(
                      "flex items-center py-2 px-3 rounded-md transition-colors hover:bg-sidebar-primary/60",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground font-semibold"
                        : "text-sidebar-foreground",
                    )}
                  >
                    <Icon size={18} className="shrink-0 mr-2" aria-hidden="true" />
                    {!collapsed && <span className="text-sm">{link.label}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="px-3 pt-2 md:py-3 border-t border-sidebar-border pb-[env(safe-area-inset-bottom)] md:mt-auto">
            <button
              onClick={handleLogout}
              className={cn(
                "flex items-center py-2 px-3 rounded-md w-full cursor-pointer hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors",
                collapsed ? "justify-start" : "", // Alterado para justify-start ou removido
                "text-sidebar-foreground",
              )}
              type="button"
              data-testid="logout-button"
              aria-label="Sair"
            >
              <LogOut size={18} className="shrink-0 mr-2" aria-hidden="true" />
              {!collapsed && <span className="text-sm">Sair</span>}
            </button>
          </div>
        </div>

        {/* Mobile Header with Close Button */}
      </div>

      {/* Botão de Menu Mobile (a ser renderizado no seu Header) */}
      <button
        onClick={openMobileSidebar}
        className={`
          fixed top-4 left-4 p-2 rounded-md bg-zinc-700 text-white shadow-md z-40 lg:hidden hover:bg-zinc-600 transition-colors 
          ${isOpenUserProfile ? "hidden" : "flex"}
          ${isOpenSidebar && "hidden"}
        `}
        type="button"
        data-testid="toggle-sidebar-mobile"
        aria-label="Abrir menu"
        aria-expanded={isOpenSidebar}
        aria-controls="sidebar-navigation"
      >
        <Menu size={20} />
      </button>
    </>
  );
};
