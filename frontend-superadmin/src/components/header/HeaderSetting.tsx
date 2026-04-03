import React, { useState, useRef, useEffect } from "react";
import { SettingIcon } from "../../assets/icons";

type SettingItem = {
  id: number;
  label: string;
  enabled: boolean;
};

const HeaderSetting: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [settings, setSettings] = useState<SettingItem[]>([
    { id: 1, label: "Enable Notifications", enabled: true },
    // { id: 2, label: "Dark Mode", enabled: false },
    { id: 3, label: "Auto Updates", enabled: true },
  ]);

  const toggleSetting = (id: number) => {
    setSettings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* ICON BUTTON */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex items-center justify-center text-gray-200 transition-colors bg-white border border-gray-200 rounded-full h-11 w-11 hover:bg-gray-100 hover:text-gray-700 "
      >
       <SettingIcon  className = "w-5 h-5 text-[var(--color-gray-400)]"/> 
      </button>

      {/* DROPDOWN */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-xl border border-gray-200 bg-white shadow-lg z-50">
          <div className="p-4 border-b border-gray-200 ">
            Header Settings
          </div>

          <div className="p-3 flex flex-col gap-3">
            {settings.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between"
              >
                <span className="text-sm">{item.label}</span>

                <button
                  onClick={() => toggleSetting(item.id)}
                  className={`w-10 h-5 rounded-full transition ${
                    item.enabled ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`h-5 w-5 bg-white rounded-full shadow transform transition ${
                      item.enabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderSetting;