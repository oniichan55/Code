import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface CardAuthProps {
  title: string;
  icon: React.ReactNode;
  value: number | string | undefined;
  percentage: number;
  color: string;
  className?: string;
}

export function CardAuth({ title, icon, value, percentage, color, className }: CardAuthProps) {
  // Mapeamento de cores para backgrounds dos ícones
  const getIconBackgroundColor = (color: string) => {
    switch (color) {
      case "cyan":
        return "bg-cyan-500/20";
      case "purple":
        return "bg-purple-500/20";
      case "emerald":
        return "bg-emerald-500/20";
      case "rose":
        return "bg-rose-500/20";
      default:
        return "bg-gray-500/20";
    }
  };

  return (
    <Card
      className={cn(
        `group bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:bg-card`,
        className,
      )}
    >
      <CardContent className="p-0 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
          <div className={cn("w-8 h-8 rounded-md flex items-center justify-center", getIconBackgroundColor(color))}>
            {icon}
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-foreground">{value && value}</span>
          <span className={`text-xs ${color} mt-1 hidden`}>{percentage} desde o último mês</span>
        </div>
      </CardContent>
    </Card>
  );
}
