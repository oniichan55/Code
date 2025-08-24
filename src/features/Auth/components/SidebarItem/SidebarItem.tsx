import { ChevronRight } from "lucide-react";
import { IconType } from "react-icons/lib";

interface SidebarItemProps {
  icon: IconType;
  label: string;
  onClick?: () => void;
}

export function SidebarItem({ icon: Icon, label, onClick }: SidebarItemProps) {
  return (
    <div
      className="w-full flex items-center justify-between px-4 py-3 md:p-2 transition-all duration-150 hover:bg-[var(--color-sidebar-hover)] hover:scale-[1.01] cursor-pointer border-b border-[var(--color-sidebar-hover)]"
      onClick={onClick}
    >
      <div className="flex items-center gap-3 text-foreground">
        <div className="p-2 bg-zinc-800 rounded-full">
          <Icon size={14} />
        </div>
        <span className="text-sm">{label}</span>
      </div>
      <ChevronRight size={18} className="text-gray-400" />
    </div>
  );
}
