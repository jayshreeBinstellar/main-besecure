import React from 'react';
import { Card } from 'primereact/card';
import { Settings, Shield, Bell, Database, Globe, Key } from 'lucide-react';

const SettingsPage: React.FC = () => {
    const settingsItems = [
        { icon: Globe, title: 'Platform Branding', desc: 'Custom logos, themes, and global UX settings.' },
        { icon: Shield, title: 'Security Policies', desc: 'Manage 2FA, password rules, and IP whitelisting.' },
        { icon: Database, title: 'Data Management', desc: 'System backups, pruning, and storage configuration.' },
        { icon: Bell, title: 'Notifications', desc: 'System alerts, email templates, and SMS gateways.' },
        { icon: Key, title: 'API Access', desc: 'Manage global API keys and internal service tokens.' },
        { icon: Settings, title: 'Workflow Rules', desc: 'Automation triggers and system scheduler settings.' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">System Settings</h1>
                <p className="text-slate-500 font-medium">Fine-tune the platform core configurations and security protocols.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {settingsItems.map((item, idx) => (
                    <Card key={idx} className="border-none shadow-xl shadow-slate-200/40 rounded-3xl hover:translate-y-[-4px] transition-all duration-300 cursor-pointer group bg-white">
                        <div className="flex flex-col gap-4">
                            <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 shadow-sm border border-primary-100">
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
