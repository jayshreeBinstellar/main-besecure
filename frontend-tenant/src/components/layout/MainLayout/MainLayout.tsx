import React, { useRef, Suspense, startTransition } from 'react';
import { LayoutDashboard, Shield, LogOut, User, Settings as SettingsIcon, Users, Globe, CreditCard } from 'lucide-react';
import { Menu } from 'primereact/menu';
import { Avatar } from 'primereact/avatar';
import { Badge } from 'primereact/badge';
import { InputText } from 'primereact/inputtext';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { logout } from '../../../redux/slices/Authentication/authenticationSlice';
import { Outlet, useNavigate } from 'react-router-dom';
import RouteConstants from '../../../routes/routeConsts';

/**
 * MainLayout provides the dashboard shell for protected routes in Tenant.
 */
const MainLayout: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAppSelector((s: any) => s.auth);
    const { tenant } = useAppSelector((s: any) => s.tenant);
    const userMenuRef = useRef<Menu>(null);

    const subdomain = window.location.hostname.split('.')[0] || 'tenant';
    const initials = user?.name ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase() : (tenant?.name?.[0] || subdomain[0]).toUpperCase();
    const businessTitle = tenant?.name || subdomain.toUpperCase();

    const onLogout = () => dispatch(logout());

    const userMenuItems = [
        {
            label: user?.name || 'Workspace Admin',
            template: (item: any) => (
                <div className="flex flex-col px-4 py-3 border-b border-slate-100">
                    <span className="text-sm font-black text-slate-900 leading-tight">{item.label}</span>
                    <span className="text-[10px] text-slate-500 truncate">{user?.email || `${subdomain}@platform.io`}</span>
                </div>
            )
        },
        { separator: true },
        {
            label: 'Account Profile',
            icon: 'pi pi-user',
            command: () => startTransition(() => navigate(RouteConstants.PROFILE)),
            template: (item: any) => (
                <div className="flex items-center gap-3 px-4 py-2 text-sm font-bold text-slate-600 hover:text-indigo-600 cursor-pointer">
                    <User size={16} />
                    <span>{item.label}</span>
                </div>
            )
        },
        {
            label: 'Workspace Settings',
            icon: 'pi pi-cog',
            command: () => startTransition(() => navigate(RouteConstants.SETTINGS)),
            template: (item: any) => (
                <div className="flex items-center gap-3 px-4 py-2 text-sm font-bold text-slate-600 hover:text-indigo-600 cursor-pointer">
                    <SettingsIcon size={16} />
                    <span>{item.label}</span>
                </div>
            )
        },
        { separator: true },
        {
            label: 'Sign Out',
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

    const sidebarMenuItems = [
        {
            label: 'Workspace Control',
            template: (item: any) => <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 pl-4 pt-4">{item.label}</p>
        },
        {
            label: 'Dashboard',
            className: 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600 rounded-xl mb-1 mx-2 transition-all duration-300 group',
            command: () => startTransition(() => navigate(RouteConstants.DASHBOARD)),
            template: (item: any) => (
                <div className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 group-hover:text-indigo-600 cursor-pointer">
                    <LayoutDashboard size={18} className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    <span>{item.label}</span>
                </div>
            )
        },
        {
            label: 'Applications',
            className: 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600 rounded-xl mb-1 mx-2 transition-all duration-300 group',
            command: () => startTransition(() => navigate(RouteConstants.APPLICATIONS)),
            template: (item: any) => (
                <div className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 group-hover:text-indigo-600 cursor-pointer">
                    <Globe size={18} className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    <span>{item.label}</span>
                </div>
            )
        },
        {
            label: 'Employees',
            className: 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600 rounded-xl mb-1 mx-2 transition-all duration-300 group',
            command: () => startTransition(() => navigate(RouteConstants.EMPLOYEES)),
            template: (item: any) => (
                <div className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 group-hover:text-indigo-600 cursor-pointer">
                    <Users size={18} className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    <span>{item.label}</span>
                </div>
            )
        },
        {
            label: 'Clients',
            className: 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600 rounded-xl mb-1 mx-2 transition-all duration-300 group',
            command: () => startTransition(() => navigate(RouteConstants.DASHBOARD)),
            template: (item: any) => (
                <div className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 group-hover:text-indigo-600 cursor-pointer">
                    <CreditCard size={18} className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    <span>{item.label}</span>
                </div>
            )
        }
    ];

    return (
        <div className="flex h-screen bg-slate-50/50 selection:bg-indigo-500/30 font-sans selection:text-indigo-900">
            {/* Sidebar */}
            <aside className="w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 flex flex-col shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)] z-20">
                <div className="p-8 border-b border-slate-100/80">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-indigo-400 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                            <Shield className="text-white" size={24} />
                        </div>
                        <h1 className="text-xl font-black tracking-tighter text-slate-900 leading-none uppercase truncate">
                            {businessTitle}
                        </h1>
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto pt-2">
                    <Menu model={sidebarMenuItems} className="w-full border-none bg-transparent p-0" />
                </nav>

                <div className="p-6 border-t border-slate-100/80">
                    <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/40">
                        <div className="flex items-center gap-3">
                            <Avatar label={initials} className="bg-indigo-100 text-indigo-600 font-black text-xs" shape="circle" />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-black text-slate-900 truncate tracking-tight">{user?.name || 'Workspace Admin'}</p>
                                <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                                    <p className="text-[10px] text-slate-500 truncate uppercase font-bold tracking-wider italic">Active</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 relative z-10 overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-10 relative z-30">
                    <div className="flex items-center gap-6 flex-1">
                        <h2 className="text-xl font-black text-slate-800 tracking-tight whitespace-nowrap uppercase tracking-widest">{businessTitle}</h2>
                        <div className="max-w-md w-full relative hidden lg:block ml-4">
                            <IconField iconPosition="left">
                                <InputIcon className="pi pi-search text-slate-400" />
                                <InputText
                                    placeholder="Search workspace..."
                                    className="w-full bg-slate-100/50 border-transparent hover:border-slate-200 focus:border-indigo-300 focus:bg-white transition-all rounded-xl py-2 pl-10 text-sm ring-0"
                                />
                            </IconField>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Tag
                            value={subdomain}
                            icon="pi pi-link"
                            severity="success"
                            className="bg-emerald-50 text-emerald-600 border-emerald-100/50 text-[10px] font-black tracking-widest uppercase hidden sm:flex px-3"
                        />
                        <div className="relative">
                            <Button
                                icon="pi pi-bell"
                                rounded
                                text
                                className="w-10 h-10 bg-white border border-slate-200/60 shadow-sm text-slate-500 hover:text-indigo-600 hover:bg-slate-50 transition-all focus:ring-0"
                            />
                            <Badge value=" " severity="danger" className="p-overlay-badge absolute top-2 right-2 w-2 h-2 p-0 min-w-0 border-2 border-white shadow-sm" />
                        </div>
                        
                        <Menu model={userMenuItems} popup ref={userMenuRef} id="popup_menu_user_tenant" appendTo={document.body} className="rounded-2xl border-slate-100 shadow-2xl p-2 w-64 mt-2" />
                        <Avatar 
                            label={initials} 
                            onClick={(e) => userMenuRef.current?.toggle(e)}
                            aria-controls="popup_menu_user_tenant"
                            aria-haspopup
                            className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-800 to-indigo-900 font-black text-white shadow-lg border border-indigo-700/50 cursor-pointer transform hover:scale-105 active:scale-95 transition-all" 
                        />
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-10 relative scroll-smooth">
                    <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none"></div>
                    <div className="relative z-10 max-w-7xl mx-auto">
                        <Suspense fallback={
                          <div className="flex flex-col items-center justify-center min-h-[400px] animate-pulse">
                            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center shadow-sm border border-indigo-100 mb-4">
                              <Shield className="text-indigo-600 animate-spin-slow" size={24} />
                            </div>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] animate-bounce">Loading Workspace Module...</p>
                          </div>
                        }>
                          <Outlet />
                        </Suspense>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
