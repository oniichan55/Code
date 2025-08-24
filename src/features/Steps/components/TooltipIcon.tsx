import React, { useState } from "react";
import { FaExclamation } from "react-icons/fa";

interface TooltipIconProps {
  content: React.ReactNode;
}

function TooltipIcon({ content }: TooltipIconProps) {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);

  return (
    <div className="relative inline-block">
      <div
        onClick={() => setIsTooltipVisible(!isTooltipVisible)}
        className="w-5 h-5 !p-2 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors flex items-center justify-center cursor-pointer"
      >
        <FaExclamation className="text-white !w-2 !h-2" />
      </div>

      {isTooltipVisible && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50 bg-blue-900 border-blue-800 text-white py-2 px-3 rounded-md text-sm max-w-xs">
          {content}
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-blue-900"></div>
        </div>
      )}
    </div>
  );
}

export default TooltipIcon;
