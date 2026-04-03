import type React from "react";
import { useEffect, useRef } from "react";
import { cn } from "../../utils";

interface DropdownProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  placement?: "left" | "right";
}

export const Dropdown: React.FC<DropdownProps> = ({
  isOpen,
  onClose,
  children,
  className = "",
  placement = "right",
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const toggle = (event.target as HTMLElement).closest(".dropdown-toggle");
      const isOurToggle = toggle && dropdownRef.current?.parentElement?.contains(toggle);

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !isOurToggle
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className={cn(
        "absolute z-40 mt-2 rounded-xl border border-gray-200 bg-white shadow-theme-lg",
        placement === "right" ? "right-0" : "left-0",
        className
      )}
    >
      {children}
    </div>
  );
};
