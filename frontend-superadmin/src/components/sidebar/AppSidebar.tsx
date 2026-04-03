


import { navItems, type NavItem } from "./NavLinks";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef, useCallback } from "react";
import { useTranslation } from 'react-i18next';
// Assume these icons are imported from an icon library
import {
  // AiIcon,
  // BoxCubeIcon,
  // CalenderIcon,
  // CallIcon,
  // CartIcon,
  // ChatIcon,
  ChevronDownIcon,
  // GridIcon,
  // ListIcon,
  // MailIcon,
  // PageIcon,
  // PieChartIcon,
  // PlugInIcon,
  // TableIcon,
  // TaskIcon,
  // UserCircleIcon,
  MoreDotIcon
} from "../../assets/icons";

import Tooltip from "../common/Tooltip";
import UserDropdown from "../header/UserDropdown";
import { useSidebar } from "../../context/SidebarContext";



// const navItems: NavItem[] = [
//   {
//     icon: <GridIcon />,
//     name: "Dashboard",
//     subItems: [
//       { name: "Ecommerce", path: "/" },
//       { name: "Analytics", path: "/analytics" },
//       { name: "Marketing", path: "/marketing" },
//       { name: "CRM", path: "/crm" },
//       { name: "Stocks", path: "/stocks" },
//       { name: "SaaS", path: "/saas", new: true },
//       { name: "Logistics", path: "/logistics", new: true },
//     ],
//   },
//   {
//     name: "AI Assistant",
//     icon: <AiIcon />,
//     new: true,
//     subItems: [
//       { name: "Text Generator", path: "/text-generator" },
//       { name: "Image Generator", path: "/image-generator" },
//       { name: "Code Generator", path: "/code-generator" },
//       { name: "Video Generator", path: "/video-generator" },
//     ],
//   },
//   {
//     name: "E-commerce",
//     icon: <CartIcon />,
//     new: true,
//     subItems: [
//       { name: "Products", path: "/products-list" },
//       { name: "Add Product", path: "/add-product" },
//       { name: "Billing", path: "/billing" },
//       { name: "Invoices", path: "/invoices" },
//       { name: "Single Invoice", path: "/single-invoice" },
//       { name: "Create Invoice", path: "/create-invoice" },
//       { name: "Transactions", path: "/transactions" },
//       { name: "Single Transaction", path: "/single-transaction" },
//     ],
//   },
//   {
//     icon: <CalenderIcon />,
//     name: "Calendar",
//     path: "/calendar",
//   },
//   {
//     icon: <UserCircleIcon />,
//     name: "User Profile",
//     path: "/profile",
//   },
//   {
//     name: "Task",
//     icon: <TaskIcon />,
//     subItems: [
//       { name: "List", path: "/task-list", pro: true },
//       { name: "Kanban", path: "/task-kanban", pro: true },
//     ],
//   },
//   {
//     name: "Forms",
//     icon: <ListIcon />,
//     subItems: [
//       { name: "Form Elements", path: "/form-elements", pro: false },
//       { name: "Form Layout", path: "/form-layout", pro: true },
//     ],
//   },
//   {
//     name: "Tables",
//     icon: <TableIcon />,
//     subItems: [
//       { name: "Basic Tables", path: "/basic-tables", pro: false },
//       { name: "Data Tables", path: "/data-tables", pro: true },
//     ],
//   },
//   {
//     name: "Pages",
//     icon: <PageIcon />,
//     subItems: [
//       { name: "File Manager", path: "/file-manager" },
//       { name: "Pricing Tables", path: "/pricing-tables" },
//       { name: "FAQ", path: "/faq" },
//       { name: "API Keys", path: "/api-keys", new: true },
//       { name: "Integrations", path: "/integrations", new: true },
//       { name: "Blank Page", path: "/blank" },
//       { name: "404 Error", path: "/error-404" },
//       { name: "500 Error", path: "/error-500" },
//       { name: "503 Error", path: "/error-503" },
//       { name: "Coming Soon", path: "/coming-soon" },
//       { name: "Maintenance", path: "/maintenance" },
//       { name: "Success", path: "/success" },
//     ],
//   },
// ];

// const othersItems: NavItem[] = [
//   {
//     icon: <PieChartIcon />,
//     name: "Charts",
//     subItems: [
//       { name: "Line Chart", path: "/line-chart", pro: true },
//       { name: "Bar Chart", path: "/bar-chart", pro: true },
//       { name: "Pie Chart", path: "/pie-chart", pro: true },
//     ],
//   },
//   {
//     icon: <BoxCubeIcon />,
//     name: "UI Elements",
//     subItems: [
//       { name: "Alerts", path: "/alerts", pro: false },
//       { name: "Avatar", path: "/avatars", pro: false },
//       { name: "Badge", path: "/badge", pro: false },
//       { name: "Breadcrumb", path: "/breadcrumb", pro: false },
//       { name: "Buttons", path: "/buttons", pro: false },
//       { name: "Buttons Group", path: "/buttons-group", pro: false },
//       { name: "Cards", path: "/cards", pro: false },
//       { name: "Carousel", path: "/carousel", pro: false },
//       { name: "Dropdowns", path: "/dropdowns", pro: false },
//       { name: "Images", path: "/images", pro: false },
//       { name: "Links", path: "/links", pro: false },
//       { name: "List", path: "/list", pro: false },
//       { name: "Modals", path: "/modals", pro: false },
//       { name: "Notification", path: "/notifications", pro: false },
//       { name: "Pagination", path: "/pagination", pro: false },
//       { name: "Popovers", path: "/popovers", pro: false },
//       { name: "Progressbar", path: "/progress-bar", pro: false },
//       { name: "Ribbons", path: "/ribbons", pro: false },
//       { name: "Spinners", path: "/spinners", pro: false },
//       { name: "Tabs", path: "/tabs", pro: false },
//       { name: "Tooltips", path: "/tooltips", pro: false },
//       { name: "Videos", path: "/videos", pro: false },
//     ],
//   },
//   {
//     icon: <PlugInIcon />,
//     name: "Authentication",
//     subItems: [
//       { name: "Sign In", path: "/signin", pro: false },
//       { name: "Sign Up", path: "/signup", pro: false },
//       { name: "Reset Password", path: "/reset-password", pro: false },
//       {
//         name: "Two Step Verification",
//         path: "/two-step-verification",
//         pro: false,
//       },
//     ],
//   },
// ];

// const supportItems: NavItem[] = [
//   {
//     icon: <ChatIcon />,
//     name: "Chat",
//     path: "/chat",
//   },
//   {
//     icon: <CallIcon />,
//     name: "Support Ticket",
//     new: true,
//     subItems: [
//       { name: "Ticket List", path: "/support-tickets" },
//       { name: "Ticket Reply", path: "/support-ticket-reply" },
//     ],
//   },
//   {
//     icon: <MailIcon />,
//     name: "Email",
//     subItems: [
//       { name: "Inbox", path: "/inbox" },
//       { name: "Details", path: "/inbox-details" },
//     ],
//   },
// ];



const AppSidebar: React.FC = () => {
  const { t } = useTranslation();
  const { isExpanded, isMobileOpen, isHovered, setIsMobileOpen, toggleSidebar, toggleMobileSidebar } =
    useSidebar();

  const handleToggle = () => {
    if (window.innerWidth >= 1280) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };
  const location = useLocation();
  // Auto-close sidebar on mobile and reset submenus on route change
  useEffect(() => {
    if (isMobileOpen) {
      setIsMobileOpen(false);
    }
    setOpenSubmenu(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "support" | "others";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {}
  );
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !isExpanded &&
        !isHovered &&
        !isMobileOpen &&
        openSubmenu !== null &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setOpenSubmenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isExpanded, isHovered, isMobileOpen, openSubmenu]);

  // const isActive = (path: string) => location.pathname === path;
  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  useEffect(() => {
    if (!isExpanded && !isHovered && !isMobileOpen) {
      setOpenSubmenu(null);
    }
  }, [isExpanded, isHovered, isMobileOpen]);

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (
    index: number,
    menuType: "main" | "support" | "others"
  ) => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const renderMenuItems = (
    items: NavItem[],
    menuType: "main" | "support" | "others"
  ) => (
    <ul className="flex flex-col gap-1">
      {items.map((nav, index) => {
        const IconComponent = nav.icon;
        return (
          <li key={nav.name} className="relative group">
            <Tooltip
              content={t(nav.name)}
              className="w-full block hover:!bg-[var(--color-white)] rounded-lg "
              placement="right"
              variant="light"
              isDisabled={
                isExpanded ||
                isHovered ||
                isMobileOpen ||
                (openSubmenu?.type === menuType && openSubmenu?.index === index)
              }
            >

              <span className="flex items-center">
                {nav.subItems ? (
                  <button
                    onClick={() => handleSubmenuToggle(index, menuType)}
                    className={`menu-item group ${openSubmenu?.type === menuType && openSubmenu?.index === index
                      ? "menu-item-active"
                      : "menu-item-inactive"
                      }`}
                  >
                    <span
                      className={`menu-item-icon-size  ${openSubmenu?.type === menuType && openSubmenu?.index === index
                        ? "menu-item-icon-active"
                        : "menu-item-icon-inactive"
                        }`}
                    >
                      <IconComponent />
                    </span>

                    {(isExpanded || isHovered || isMobileOpen) && (
                      <span className="menu-item-text whitespace-nowrap">{t(nav.name)}</span>
                    )}
                    {nav.new && (isExpanded || isHovered || isMobileOpen) && (
                      <span
                        className={`ml-auto absolute right-10 ${openSubmenu?.type === menuType &&
                          openSubmenu?.index === index
                          ? "menu-dropdown-badge-active"
                          : "menu-dropdown-badge-inactive"
                          } menu-dropdown-badge`}
                      >
                        new
                      </span>
                    )}
                    {(isExpanded || isHovered || isMobileOpen) && (
                      <ChevronDownIcon
                        className={`ml-auto w-5 h-5 transition-transform duration-200 ${openSubmenu?.type === menuType &&
                          openSubmenu?.index === index
                          ? "rotate-180 text-brand-500"
                          : ""
                          }`}
                      />
                    )}
                  </button>
                ) : (
                  nav.path && (
                    <Link
                      to={nav.path}
                      className={`menu-item group  ${isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                        }`}
                    >
                      <span
                        className={`menu-item-icon-size ${isActive(nav.path)
                          ? "menu-item-icon-active"
                          : "menu-item-icon-inactive"
                          }`}
                      >
                        <IconComponent />
                      </span>
                      {(isExpanded || isHovered || isMobileOpen) && (
                        <span className="menu-item-text whitespace-nowrap">{t(nav.name)}</span>
                      )}
                    </Link>
                  )
                )}
                {nav.subItems && nav.subItems.length > 0 && (!isExpanded || !isHovered || isMobileOpen) && (
                  <span className="menu-item-text absolute -right-4">
                    <MoreDotIcon className="w-5 h-5 text-[var(--color-white)]  " />
                  </span>
                )}
              </span>
            </Tooltip>
            {/* Accordion Submenu (for expanded view) */}
            {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
              <div
                ref={(el) => {
                  subMenuRefs.current[`${menuType}-${index}`] = el;
                }}
                className="overflow-hidden transition-[height] duration-300"
                style={{
                  height:
                    openSubmenu?.type === menuType && openSubmenu?.index === index
                      ? `${subMenuHeight[`${menuType}-${index}`] || 0}px`
                      : "0px",
                }}
              >
                <ul className="mt-2 space-y-1 ml-9">
                  {nav.subItems.map((subItem) => (
                    <li key={subItem.name}>
                      <Link
                        to={subItem.path}
                        className={`menu-dropdown-item whitespace-nowrap ${isActive(subItem.path)
                          ? "menu-dropdown-item-active"
                          : "menu-dropdown-item-inactive"
                          }`}
                      >
                        {t(subItem.name)}
                        <span className="flex items-center hover:bg-[var(--color-white)] gap-1 ml-auto">
                          {subItem.new && (
                            <span
                              className={`ml-auto ${isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                                } menu-dropdown-badge`}
                            >
                              new
                            </span>
                          )}
                          {subItem.pro && (
                            <span
                              className={`ml-auto ${isActive(subItem.path)
                                ? "menu-dropdown-badge-pro-active"
                                : "menu-dropdown-badge-pro-inactive"
                                } menu-dropdown-badge-pro`}
                            >
                              pro
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Flyout Submenu (for collapsed view) */}
            {nav.subItems && (!isExpanded && !isHovered && !isMobileOpen) && (
              <div
                className={`absolute left-full top-0 ml-3 w-[200px] rounded-lg border border-gray-200 bg-white shadow-theme-lg  z-50 transition-all duration-200 ${openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "opacity-100 visible translate-x-0"
                  : "opacity-0 invisible -translate-x-2"
                  }`}
              >
                <ul className="flex flex-col gap-1 p-3 ">
                  {nav.subItems.map((subItem) => (
                    <li key={subItem.name}>
                      <Link
                        to={subItem.path}
                        className={`menu-dropdown-item whitespace-nowrap ${isActive(subItem.path)
                          ? "menu-dropdown-item-active-collapsed"
                          : "menu-dropdown-item-inactive-collapsed"
                          }`}
                      >
                        {t(subItem.name)}
                        <span className="flex items-center hover:bg-[var(--color-white)] gap-1 ml-auto">
                          {subItem.new && (
                            <span
                              className={`ml-auto ${isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                                } menu-dropdown-badge`}
                            >
                              new
                            </span>
                          )}
                          {subItem.pro && (
                            <span
                              className={`ml-auto ${isActive(subItem.path)
                                ? "menu-dropdown-badge-pro-active"
                                : "menu-dropdown-badge-pro-inactive"
                                } menu-dropdown-badge-pro`}
                            >
                              pro
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  );

  return (
    <aside
      ref={sidebarRef}
      className={`fixed  flex flex-col  top-0 px-5 left-0 bg-[var(--color-brand-500)] text-[var(--color-gray-100)] h-screen duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] z-50 border-r border-[var(--color-gray-200)]
        ${isExpanded || isMobileOpen
          ? "w-[290px]"
          : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        xl:translate-x-0`}
    >
      <button
        className={`absolute right-0 top-[25px] translate-x-1/2 items-center justify-center w-8 h-8 text-[var(--color-black)] bg-white border-gray-200 rounded-full hover:bg-[var(--color-brand-50)] transition-all border shadow-theme-md hidden xl:flex z-999999 ${!isExpanded && !isHovered ? "" : ""
          }`}
        onClick={handleToggle}
      >
        <svg
          className={`transition-transform duration-300 ${isExpanded || isHovered ? "" : "rotate-180"}`}
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.16663 10H15.8333M4.16663 10L8.33329 5.83337M4.16663 10L8.33329 14.1667"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div
        className={`
          relative py-6 flex items-center ${isExpanded || isHovered || isMobileOpen ? "justify-between" : "justify-center"
          }`}
      >
        <Link to="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <img
                className="dark:hidden"
                src="/images/logo/logo-dark.svg"
                alt="Logo"
                width={150}
                height={40}
              />
              <img
                className="hidden dark:block"
                src="/images/logo/logo-dark.svg"
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <img
              src="/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className={`flex flex-col flex-1 duration-300 ease-linear no-scrollbar ${isExpanded || isHovered || isMobileOpen ? 'overflow-y-auto' : 'overflow-visible'}`}>
        <nav className="mb-6 flex-1">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-[var(--color-white)] ${!isExpanded && !isHovered
                  ? "xl:justify-center"
                  : "justify-start"
                  }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Menu"
                ) : (
                  <svg viewBox="0 0 50 4" fill="none"><line x1="1" y1="2" x2="49" y2="2" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                )}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>
            {/* <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-[var(--color-white)] ${!isExpanded && !isHovered
                  ? "xl:justify-center"
                  : "justify-start"
                  }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Support"
                ) : (
                  <svg viewBox="0 0 50 4" fill="none"><line x1="1" y1="2" x2="49" y2="2" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                )}
              </h2>
              {renderMenuItems(supportItems, "support")}
            </div>
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-[var(--color-white)] ${!isExpanded && !isHovered
                  ? "xl:justify-center"
                  : "justify-start"
                  }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Others"
                ) : (
                  // horizontal line icon
                  <svg viewBox="0 0 50 4" fill="none"><line x1="1" y1="2" x2="49" y2="2" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                )}
              </h2>
              {renderMenuItems(othersItems, "others")}
            </div> */}
          </div>
        </nav>

      </div>
      <div className="mt-auto py-6 border-t border-gray-200 ">
        <UserDropdown isCollapsed={!isExpanded && !isHovered && !isMobileOpen} />
      </div>
    </aside>
  );
};

export default AppSidebar;
