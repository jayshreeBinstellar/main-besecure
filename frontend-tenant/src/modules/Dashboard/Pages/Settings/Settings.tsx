import React from 'react';
import { Card } from 'primereact/card';
import { useAppSelector } from '../../../../redux/hooks';
import { Settings, Shield, Bell, Database, Globe, Key, Users, Layout } from 'lucide-react';

const SettingsPage: React.FC = () => {
    const { tenant } = useAppSelector((state) => state.tenant);

    const settingsItems = [
        { icon: Layout, title: 'Workspace Theme', desc: 'Customize colors, logos, and dashboard layout.' },
        { icon: Users, title: 'User Management', desc: 'Manage employees, groups, and role permissions.' },
        { icon: Shield, title: 'Security & MFA', desc: 'Enforce MFA policies and session timeouts.' },
        { icon: Key, title: 'Password Policy', desc: 'Set minimum length, complexity, and expiry rules.' },
        { icon: Bell, title: 'Communications', desc: 'Configure email templates and system alerts.' },
        { icon: Database, title: 'App Integrations', desc: 'Manage SSO applications and directory sync.' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                        <Settings size={18} />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase tracking-wider">{tenant?.name || 'Workspace'} Settings</h1>
                </div>
                <p className="text-slate-500 font-medium">Configure and manage your organization's security and platform preferences.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {settingsItems.map((item, idx) => (
                    <Card key={idx} className="border-none shadow-xl shadow-slate-200/40 rounded-3xl hover:translate-y-[-4px] transition-all duration-300 cursor-pointer group bg-white border border-slate-50">
                        <div className="flex flex-col gap-4">
                            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm border border-indigo-100">
                                <item.icon size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tight mb-1">{item.title}</h3>
                                <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default SettingsPage;
