import { useEffect, ReactNode } from "react";
import { useHeader } from "../../context/HeaderContext";

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: ReactNode;
}

interface BreadcrumbProps {
  pageTitle: string;
  breadcrumbItems?: BreadcrumbItem[];
  headerAction?: ReactNode;
}

const PageBreadcrumb: React.FC<BreadcrumbProps> = ({ 
  pageTitle, 
  breadcrumbItems,
  headerAction
}) => {
  const { setTitle, setBreadcrumbItems, setHeaderAction } = useHeader();

  useEffect(() => {
    setTitle(pageTitle);
    if (breadcrumbItems) {
      setBreadcrumbItems(breadcrumbItems);
    } else {
      // Default breadcrumb if none provided: Home > pageTitle
      setBreadcrumbItems([
        { label: "Home", href: "/" },
        { label: pageTitle }
      ]);
    }

    if (headerAction) {
      setHeaderAction(headerAction);
    } else {
      setHeaderAction(null);
    }

    // Optional: Clean up on unmount if needed, but usually not necessary for page changes
    return () => {
      setHeaderAction(null);
    };
  }, [pageTitle, breadcrumbItems, headerAction, setTitle, setBreadcrumbItems, setHeaderAction]);

  return null; // Page breadcrumbs are now handled by the AppHeader
};

export default PageBreadcrumb;
