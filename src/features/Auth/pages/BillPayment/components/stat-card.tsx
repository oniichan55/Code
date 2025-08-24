import { LucideIcon, Minus, TrendingDown, TrendingUp } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant?: "default" | "success" | "warning" | "pending" | "danger";
  className?: string;
  subtitle?: string;
  trend?: {
    value: number;
    direction: "up" | "down" | "neutral";
    period?: string;
  };
  loading?: boolean;
}

const variantStyles = {
  default: "text-primary",
  success: "text-green-600",
  warning: "text-yellow-600",
  pending: "text-blue-600",
  danger: "text-red-600",
};

const iconStyles = {
  default: "text-primary/60 bg-primary/10",
  success: "text-green-600/60 bg-green-600/10",
  warning: "text-yellow-600/60 bg-yellow-600/10",
  pending: "text-blue-600/60 bg-blue-600/10",
  danger: "text-red-600/60 bg-red-600/10",
};

const trendStyles = {
  up: "text-green-600 bg-green-600/10",
  down: "text-red-600 bg-red-600/10",
  neutral: "text-muted-foreground bg-muted/10",
};

export function StatCard({
  title,
  value,
  icon: Icon,
  variant = "default",
  className,
  subtitle,
  trend,
  loading = false,
}: StatCardProps) {
  const getTrendIcon = () => {
    switch (trend?.direction) {
      case "up":
        return TrendingUp;
      case "down":
        return TrendingDown;
      case "neutral":
        return Minus;
      default:
        return TrendingUp;
    }
  };

  const TrendIcon = getTrendIcon();

  return (
    <Card
      className={cn(
        "group transition-all duration-300 hover:shadow-elevated hover:-translate-y-1",
        "cursor-pointer bg-gradient-card border-0 relative overflow-hidden",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-transparent before:to-black/5",
        "hover:before:to-black/10",
        loading && "animate-pulse",
        className,
      )}
    >
      <CardContent className="p-6 relative z-10">
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-muted-foreground leading-none">{title}</p>
              {loading && <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />}
            </div>

            <div className="space-y-1">
              {loading ? (
                <div className="h-8 w-16 bg-muted rounded animate-pulse" />
              ) : (
                <p
                  className={cn(
                    "text-2xl font-bold transition-all duration-300",
                    "group-hover:scale-105",
                    variantStyles[variant],
                  )}
                >
                  {typeof value === "number" ? value.toLocaleString() : value}
                </p>
              )}

              {subtitle && <p className="text-xs text-muted-foreground/80">{subtitle}</p>}

              {/* Trend indicator */}
              {trend && !loading && (
                <div
                  className={cn(
                    "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                    "transition-all duration-300",
                    trendStyles[trend.direction],
                  )}
                >
                  <TrendIcon className="h-3 w-3" />
                  <span>
                    {trend.value > 0 && "+"}
                    {trend.value}%
                  </span>
                  {trend.period && <span className="opacity-80">{trend.period}</span>}
                </div>
              )}
            </div>
          </div>

          <div
            className={cn(
              "p-3 rounded-full transition-all duration-300",
              "group-hover:scale-110 group-hover:rotate-6",
              iconStyles[variant],
              loading && "animate-pulse",
            )}
          >
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5 pointer-events-none" />
    </Card>
  );
}
