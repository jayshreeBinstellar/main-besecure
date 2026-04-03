import React, { ReactNode } from "react";

interface TooltipProps {
  content: string;
  children: ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
  variant?: "light" | "dark";
  className?: string;
  isDisabled?: boolean;
}

const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = "right",
  variant = "dark",
  className = "",
  isDisabled = false,
}) => {
  // Do not unmount wrapper to preserve DOM node state during animations

  const getPlacementClasses = () => {
    switch (placement) {
      case "right":
        return "absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2";
      case "left":
        return "absolute right-full top-1/2 z-50 mr-3 -translate-y-1/2";
      case "top":
        return "absolute bottom-full left-1/2 z-50 mb-3 -translate-x-1/2";
      case "bottom":
        return "absolute top-full left-1/2 z-50 mt-3 -translate-x-1/2";
      default:
        return "absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2";
    }
  };

  const getArrowClasses = () => {
    switch (placement) {
      case "right":
        return "left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 border-l border-b";
      case "left":
        return "right-0 top-1/2 -translate-y-1/2 translate-x-1/2 border-r border-t";
      case "top":
        return "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 border-b border-r";
      case "bottom":
        return "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 border-t border-l";
      default:
        return "";
    }
  };

  const variantClasses = {
    dark: "bg-[#1E2634] text-white",
    light: "bg-white text-gray-700 shadow-theme-lg border border-gray-200",
  };

  return (
    <div className={`relative inline-block group/tooltip ${className}`}>
      {children}
      {!isDisabled && (
        <div
          className={`invisible absolute z-50 opacity-0 transition-opacity duration-300 group-hover/tooltip:visible group-hover/tooltip:opacity-100 ${getPlacementClasses()}`}
        >
          <div className="relative">
            <div
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium drop-shadow-4xl ${variantClasses[variant]}`}
            >
              {content}
            </div>
            <div
              className={`absolute h-2 w-2 rotate-45 ${
                variant === "dark" ? "bg-[#1E2634]" : "bg-white border-gray-200"
              } ${getArrowClasses()}`}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tooltip;
