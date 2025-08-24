import React from "react";

// Componente TooltipProvider simplificado
export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

// Componente Tooltip simplificado
export function Tooltip({ children }: { children: React.ReactNode; delayDuration?: number; open?: boolean }) {
  return <>{children}</>;
}

// Componente TooltipTrigger simplificado
export function TooltipTrigger({ children, asChild }: { children: React.ReactNode; asChild?: boolean }) {
  return asChild ? <>{children}</> : <span>{children}</span>;
}

// Componente TooltipContent simplificado
export function TooltipContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className} style={{ display: "none" }}>
      {children}
    </div>
  );
}
