import React, { useEffect, useRef, useState } from "react";
import { FaExclamation } from "react-icons/fa";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface TooltipIconProps {
  content: React.ReactNode;
}

function TooltipIcon({ content }: TooltipIconProps) {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const exclamationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isTooltipVisible && exclamationRef.current && !exclamationRef.current.contains(event.target as Node)) {
        setIsTooltipVisible(false);
      }
    };

    if (isTooltipVisible) {
      document.addEventListener("mousedown", handleClickOutside);
    }
  }, [isTooltipVisible]);

  return (
    <TooltipProvider>
      <Tooltip delayDuration={200} open={isTooltipVisible}>
        <TooltipTrigger asChild>
          <div
            ref={exclamationRef}
            onClick={() => setIsTooltipVisible(!isTooltipVisible)}
            className="w-5 h-5 !p-2 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors flex items-center justify-center cursor-pointer inline-flex items-center justify-center cursor-pointer gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"
          >
            <FaExclamation className="text-white !w-2 !h-2" />
          </div>
        </TooltipTrigger>
        <TooltipContent className="bg-blue-900 border-blue-800 text-white py-2">{content}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export default TooltipIcon;
