import type { ComponentType } from "react";
import { LayoutDashboard, Globe, Package, CreditCard, FileText, ShieldCheck, BarChart3, History, Settings as SettingsIcon, User } from 'lucide-react';

export type NavItem = {
    name: string;
    icon?: ComponentType<any>;
    path?: string;
    new?: boolean;
    subItems?: {
        name: string;
        path: string;
        pro?: boolean;
        new?: boolean;
    }[];
};

export const navItems: NavItem[] = [
    {
        name: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard",
    },
    {
        name: "Tenant Management",
        icon: Globe,
        path: "/tenant-management",
    },
    {
        name: "Plan Management",
        icon: Package,
        path: "/plan-management",
    },
    {
        name: "Subscription Billing",
        icon: CreditCard,
        subItems: [
            { name: "Invoices", path: "/invoices" },
        ],
    },
    {
        name: "Support Impersonation",
        icon: ShieldCheck,
        path: "/support-impersonation",
    },
    {
        name: "Reports",
        icon: BarChart3,
        path: "/reports",
    },
    {
        name: "Audit Logs",
        icon: History,
        path: "/audit-logs",
    },
    {
        name: "Settings",
        icon: SettingsIcon,
        path: "/dashboard/settings",
    },
    {
        name: "Profile",
        icon: User,
        path: "/dashboard/profile",
    },
];

