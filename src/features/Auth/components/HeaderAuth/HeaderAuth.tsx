import { User } from "lucide-react";
import { Link } from "react-router";

// import { ModeToggle } from "@/components/ModeToggle/ModeToggle";
import { useMobile } from "@/hook/useMobile";
import { useAuth } from "@/provider/AuthProvider";

export function HeaderAuth() {
  const { user } = useAuth();
  const isMobile = useMobile();

  return (
    <header className="w-full flex items-center justify-between border-b border-border px-4 pt-4 pb-2 sticky top-0 bg-background z-10">
      {!isMobile && (
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-foreground">Painel financeiro</h1>
          <span className="text-muted-foreground hidden md:block">
            Bem-vindo de volta! Aqui está sua visão financeira
          </span>
        </div>
      )}

      <div className="flex items-center gap-3 ml-auto">
        {/* <ModeToggle /> */}

        <Link to="/auth/control-panel" className="flex items-center gap-2 cursor-pointer" data-testid="user-icon">
          <div className="rounded-full bg-gradient-to-br from-primary to-primary/80 w-9 h-9 flex items-center justify-center">
            <User size={20} className="text-primary-foreground" />
          </div>

          {!isMobile && (
            <div className="flex flex-col items-start justify-between">
              <span className="text-sm font-medium text-foreground">{user?.fullname}</span>
              <strong className="text-xs text-muted-foreground">{user?.username}</strong>
            </div>
          )}
        </Link>
      </div>
    </header>
  );
}
