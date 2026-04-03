import React, { createContext, useContext, useState, ReactNode } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: ReactNode;
}

interface HeaderContextType {
  title: string;
  breadcrumbItems: BreadcrumbItem[];
  headerAction: ReactNode;
  setTitle: (title: string) => void;
  setBreadcrumbItems: (items: BreadcrumbItem[]) => void;
  setHeaderAction: (action: ReactNode) => void;
}

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

export const HeaderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [title, setTitle] = useState("Dashboard");
  const [breadcrumbItems, setBreadcrumbItems] = useState<BreadcrumbItem[]>([]);
  const [headerAction, setHeaderAction] = useState<ReactNode>(null);

  return (
    <HeaderContext.Provider
      value={{
        title,
        breadcrumbItems,
        headerAction,
        setTitle,
        setBreadcrumbItems,
        setHeaderAction,
      }}
    >
      {children}
    </HeaderContext.Provider>
  );
};

export const useHeader = () => {
  const context = useContext(HeaderContext);
  if (!context) {
    throw new Error("useHeader must be used within a HeaderProvider");
  }
  return context;
};
