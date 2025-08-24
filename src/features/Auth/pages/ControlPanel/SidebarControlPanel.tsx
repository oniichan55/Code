import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/provider/AuthProvider";

import { Role, TabItem } from "./ControlPanel";

interface SidebarControlPanelProps {
  handleTabChange: (value: string) => void;
  tabsData: TabItem[];
}

export function SidebarControlPanel({ handleTabChange, tabsData }: SidebarControlPanelProps) {
  const { user } = useAuth();
  const navItemsFilter = tabsData.filter(() => tabsData.some((tab) => tab.role.includes(user?.role as Role)));

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden text-foreground">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0 bg-sidebar border-r border-border">
        <div className="flex flex-col gap-4 py-4">
          <div className="h-auto flex items-center gap-2 border-b border-sidebar-border pb-4 px-2">
            <img src="/logo.png" alt="Logo" className="w-10 h-8" />
            <h2 className="text-lg font-semibold text-sidebar-foreground">Painel de Controle</h2>
          </div>

          {navItemsFilter.map((item) => (
            <div
              key={item.value}
              className="flex items-center gap-2 rounded-lg px-4 py-2 mx-2 cursor-pointer text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              onClick={() => handleTabChange(item.value)}
            >
              {<item.icon className="w-4 h-4" />}
              {item.label}
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
