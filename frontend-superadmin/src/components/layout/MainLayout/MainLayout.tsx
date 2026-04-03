import React, { useRef, Suspense, startTransition } from 'react';
import { Globe, LogOut, LayoutDashboard, User, Settings as SettingsIcon, Bell, Package, CreditCard, FileText, ShieldCheck, BarChart3, History, ChevronDown } from 'lucide-react';
import { Menu } from 'primereact/menu';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { logout } from '../../../redux/slices/Authentication/authenticationSlice';
import { Outlet, Navigate, useNavigate } from 'react-router-dom';
import RouteConstants from '../../../routes/routeConsts';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '../../LanguageSelector/LanguageSelector';
import AppSidebar from '../../sidebar/AppSidebar';
import { SidebarProvider, useSidebar } from '../../../context/SidebarContext';
import AppHeader from './AppHeader';
import { HeaderProvider, useHeader } from '../../../context/HeaderContext';
import Backdrop from '../../common/Backdrop';

/**
 * MainLayout provides the dashboard shell for protected routes.
 */
const Layout: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, token } = useAppSelector((s) => s.auth);
  const userMenuRef = useRef<Menu>(null);
  const [isBillingExpanded, setIsBillingExpanded] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('dashboard');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const initials = user?.name
    ? String(user.name)
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .toUpperCase()
    : 'SA';

  const onLogout = () => dispatch(logout());

  const userMenuItems = [
    {
        label: user?.name || t('super_admin'),
        template: (item: any) => (
            <div className="flex flex-col px-4 py-3 border-b border-slate-100">
                <span className="text-sm font-black text-slate-900 leading-tight">{item.label}</span>
                <span className="text-[10px] text-slate-500 truncate">{user?.email || 'admin@system.io'}</span>
            </div>
        )
    },
    { separator: true },
    {
        label: t('my_profile'),
        icon: 'pi pi-user',
        command: () => startTransition(() => navigate(RouteConstants.PROFILE)),
        template: (item: any) => (
            <div className="flex items-center gap-3 px-4 py-2 text-sm font-bold text-slate-600 hover:text-primary-600 cursor-pointer">
                <User size={16} />
                <span>{item.label}</span>
            </div>
        )
    },
    {
        label: t('settings'),
        icon: 'pi pi-cog',
        command: () => startTransition(() => navigate(RouteConstants.SETTINGS)),
        template: (item: any) => (
            <div className="flex items-center gap-3 px-4 py-2 text-sm font-bold text-slate-600 hover:text-primary-600 cursor-pointer">
                <SettingsIcon size={16} />
                <span>{item.label}</span>
            </div>
        )
    },
    { separator: true },
    {
        label: t('sign_out'),
        icon: 'pi pi-power-off',
        command: onLogout,
        template: (item: any) => (
            <div className="flex items-center gap-3 px-4 py-2 text-sm font-bold text-rose-500 hover:bg-rose-50 cursor-pointer rounded-lg m-1">
                <LogOut size={16} />
                <span>{item.label}</span>
            </div>
        )
    }
  ];

  const getMenuItemClass = (id: string, isSubItem: boolean = false) => {
    const isActive = activeTab === id;
    const baseClass = `rounded-xl mb-1 mx-2 ${isSubItem ? 'ml-6 ' : ''}transition-all duration-300 group`;
    
    if (isActive) {
        return `bg-primary-50 text-primary-600 shadow-[0_4px_12px_-4px_rgba(14,165,233,0.15)] border border-primary-100/50 ${baseClass}`;
    }
    return `text-slate-500 hover:bg-slate-50 hover:text-slate-900 border border-transparent ${baseClass}`;
  };

  const menuTemplate = (item: any, id: string, Icon: any, hasChevron?: boolean) => {
      const isActive = activeTab === id;
      return (
          <div className={`flex items-center justify-between px-4 py-3 text-sm font-bold cursor-pointer w-full ${isActive ? 'text-primary-600' : 'text-slate-500 group-hover:text-slate-900'}`}>
              <div className="flex items-center gap-3">
                  <Icon size={18} className={`${isActive ? '' : 'text-slate-400 group-hover:text-primary-500'} transition-colors`} />
                  <span>{item.label}</span>
              </div>
              {hasChevron && (
                  <ChevronDown size={16} className={`text-slate-400 transition-transform duration-300 ${isBillingExpanded ? 'rotate-180' : ''}`} />
              )}
          </div>
      );
  };

  const handleDemoNavigation = (id: string, route: string) => {
      setActiveTab(id);
      startTransition(() => navigate(route));
  };

  const sidebarMenuItems = [
    {
      label: t('platform_overview'),
      template: (item: any) => <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 pl-4 pt-4">{item.label}</p>
    },
    {
        label: t('dashboard'),
        className: getMenuItemClass('dashboard'),
        command: () => handleDemoNavigation('dashboard', RouteConstants.DASHBOARD),
        template: (item: any) => menuTemplate(item, 'dashboard', LayoutDashboard)
    },
    {
        label: t('tenant_management'),
        className: getMenuItemClass('tenant_management'),
        command: () => handleDemoNavigation('tenant_management', RouteConstants.DASHBOARD),
        template: (item: any) => menuTemplate(item, 'tenant_management', Globe)
    },
    {
        label: t('plan_management'),
        className: getMenuItemClass('plan_management'),
        command: () => handleDemoNavigation('plan_management', RouteConstants.DASHBOARD),
        template: (item: any) => menuTemplate(item, 'plan_management', Package)
    },
    {
        label: t('subscription_billing'),
        className: getMenuItemClass('subscription_billing'),
        command: () => setIsBillingExpanded(!isBillingExpanded),
        template: (item: any) => menuTemplate(item, 'subscription_billing', CreditCard, true)
    },
    ...(isBillingExpanded ? [
        {
            label: t('invoices'),
            className: getMenuItemClass('invoices', true),
            command: () => handleDemoNavigation('invoices', RouteConstants.DASHBOARD),
            template: (item: any) => menuTemplate(item, 'invoices', FileText)
        }
    ] : []),
    {
        label: t('support_impersonation'),
        className: getMenuItemClass('support_impersonation'),
        command: () => handleDemoNavigation('support_impersonation', RouteConstants.DASHBOARD),
        template: (item: any) => menuTemplate(item, 'support_impersonation', ShieldCheck)
    },
    {
        label: t('reports'),
        className: getMenuItemClass('reports'),
        command: () => handleDemoNavigation('reports', RouteConstants.DASHBOARD),
        template: (item: any) => menuTemplate(item, 'reports', BarChart3)
    },
    {
        label: t('audit_logs'),
        className: getMenuItemClass('audit_logs'),
        command: () => handleDemoNavigation('audit_logs', RouteConstants.DASHBOARD),
        template: (item: any) => menuTemplate(item, 'audit_logs', History)
    },
    {
        label: t('settings'),
        className: getMenuItemClass('settings'),
        command: () => handleDemoNavigation('settings', RouteConstants.SETTINGS),
        template: (item: any) => menuTemplate(item, 'settings', SettingsIcon)
    },
    {
        label: t('profile'),
        className: getMenuItemClass('profile'),
        command: () => handleDemoNavigation('profile', RouteConstants.PROFILE),
        template: (item: any) => menuTemplate(item, 'profile', User)
    }
  ];

   const {
    //  isExpanded, isHovered,
     isMobileOpen } = useSidebar();
  const { title, breadcrumbItems, headerAction } = useHeader();

  return (
    <>
    <div className="min-h-screen xl:flex">
      {/* Sidebar */}
      {/* <aside className="w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 flex flex-col shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)] z-20">
        <div className="p-8 border-b border-slate-100/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-400 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
              <Globe className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-slate-900 leading-none">
              SUPER<span className="text-primary-600">ADMIN</span>
            </h1>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto pt-2">
          <Menu model={sidebarMenuItems} className="!w-full border-none bg-transparent p-0" />
        </nav>

        <div className="p-6 border-t border-slate-100/80">
          <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/40">
            <div className="flex items-center gap-3">
              <Avatar label={initials} className="bg-primary-100 text-primary-600 font-black text-xs" shape="circle" size="normal" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-black text-slate-900 truncate tracking-tight">{user?.name || t('super_admin')}</p>
                <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                    <p className="text-[10px] text-slate-500 truncate uppercase font-bold tracking-wider italic">{t('online')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside> */}
      
      <AppSidebar/>
      <Backdrop/>
      {/* Main Content */}
      {/* <main className="flex-1 flex flex-col min-w-0 relative z-10 overflow-hidden"> */}
        {/* Header */}
        {/* <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-10 relative z-30">
          <div className="flex items-center gap-6 flex-1">
            <h2 className="text-xl font-black text-slate-800 tracking-tight whitespace-nowrap">{t('overview')}</h2>
            <div className="max-w-md w-full relative hidden lg:block ml-4">
              <IconField iconPosition="left">
                <InputIcon className="pi pi-search text-slate-400" />
                <InputText
                    placeholder={t('search_platform')}
                    className="w-full bg-slate-100/50 border-transparent hover:border-slate-200 focus:border-primary-300 focus:bg-white transition-all rounded-xl py-2 pl-10 text-sm ring-0"
                />
              </IconField>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSelector />
            <div className="relative">
                <Button
                    icon="pi pi-bell"
                    rounded
                    text
                    className="w-10 h-10 bg-white border border-slate-200/60 shadow-sm text-slate-500 hover:text-primary-600 hover:bg-slate-50 transition-all focus:ring-0"
                />
                <Badge value=" " severity="danger" className="p-overlay-badge absolute top-2 right-2 w-2 h-2 p-0 min-w-0 border-2 border-white shadow-sm" />
            </div>
            
            <Menu model={userMenuItems} popup ref={userMenuRef} id="popup_menu_user" appendTo={document.body} className="rounded-2xl border-slate-100 shadow-2xl p-2 w-64 mt-2" />
            <Avatar 
                label={initials} 
                onClick={(e) => userMenuRef.current?.toggle(e)}
                aria-controls="popup_menu_user"
                aria-haspopup
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 font-black text-white shadow-lg border border-slate-700/50 cursor-pointer transform hover:scale-105 active:scale-95 transition-all" 
            />
          </div>
        </header> */}
        <div   className={`flex-1 transition-[width,transform] duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] xl:ml-[90px] ${isMobileOpen ? "ml-0" : ""}`}>
          <AppHeader title={title} breadcrumbItems={breadcrumbItems} headerAction={headerAction}  />

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-10 relative scroll-smooth">
          <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary-500/5 to-transparent pointer-events-none"></div>
          <div className="relative z-10 max-w-7xl mx-auto">
            <Suspense fallback={
              <div className="flex flex-col items-center justify-center min-h-[400px] animate-pulse">
                <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center shadow-sm border border-primary-50 mb-4">
                  <Globe className="text-primary-600 animate-spin-slow" size={24} />
                </div>
                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] animate-bounce">{t('initializing_module')}</p>
              </div>
            }>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </div>
      {/* </main> */}
    </div>
      </>
  );
};

const MainLayout: React.FC =() => {
  return (
      <SidebarProvider>
      <HeaderProvider>
        <Layout />
      </HeaderProvider>
    </SidebarProvider>
  )
}

export default MainLayout
