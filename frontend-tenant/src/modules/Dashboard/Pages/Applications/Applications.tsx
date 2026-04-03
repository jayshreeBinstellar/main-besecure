import React from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Globe, Shield, ExternalLink, Plus, Search, Grid } from 'lucide-react';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { InputText } from 'primereact/inputtext';

const Applications: React.FC = () => {
    // Placeholder for applications data
    const applications = [
        { id: 1, name: 'Google Workspace', type: 'SSO', url: 'https://workspace.google.com', status: 'ACTIVE', protocol: 'SAML' },
        { id: 2, name: 'Slack', type: 'SSO', url: 'https://slack.com', status: 'ACTIVE', protocol: 'OIDC' },
        { id: 3, name: 'GitHub Enterprise', type: 'SSO', url: 'https://github.com', status: 'ACTIVE', protocol: 'SAML' },
        { id: 4, name: 'Zoom', type: 'SSO', url: 'https://zoom.us', status: 'INACTIVE', protocol: 'OAUTH' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Connected Applications</h1>
                <p className="text-slate-500 font-medium">Manage Single Sign-On (SSO) integrations and application access policies.</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <IconField iconPosition="left">
                        <InputIcon className="pi pi-search text-slate-400" />
                        <InputText placeholder="Search apps..." className="bg-white border text-sm rounded-xl py-2 px-10 focus:ring-indigo-500/20 w-64" />
                    </IconField>
                    <Button icon="pi pi-th-large" text className="text-indigo-600 bg-indigo-50 rounded-xl" />
                </div>
                <Button 
                    label="Add Application" 
                    icon="pi pi-plus" 
                    className="bg-indigo-600 border-none shadow-lg shadow-indigo-200 rounded-xl px-6 py-2.5 font-bold hover:bg-indigo-700 transition-all text-sm" 
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {applications.map((app) => (
                    <Card key={app.id} className="border-none shadow-xl shadow-slate-200/40 rounded-3xl hover:translate-y-[-4px] transition-all duration-300 bg-white group border border-slate-50">
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-start">
                                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm border border-indigo-100">
                                    <Globe size={24} />
                                </div>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${app.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                                    {app.status}
                                </span>
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tight mb-0.5">{app.name}</h3>
                                <div className="flex items-center gap-2 text-indigo-600 font-bold text-[10px] tracking-widest uppercase opacity-70">
                                    <Shield size={12} />
                                    <span>{app.protocol} • {app.type}</span>
                                </div>
                            </div>
                            <p className="text-xs text-slate-500 font-medium line-clamp-2">
                                Securely access {app.name} using standardized {app.protocol} authentication protocols for your organization.
                            </p>
                            <div className="pt-2 flex gap-2">
                                <Button label="Manage" className="flex-1 bg-slate-900 border-none rounded-xl text-xs py-2 h-10 hover:bg-black transition-all font-bold" />
                                <Button icon="pi pi-external-link" text className="bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100" onClick={() => window.open(app.url, '_blank')} />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Applications;
