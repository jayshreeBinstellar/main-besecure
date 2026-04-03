import React, { useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { Button } from 'primereact/button';
import { useAppDispatch, useAppSelector } from '../../../../redux/hooks';
import { fetchTenants } from '../../../../redux/thunks/Tenants/tenantsThunk';
import { Globe, Plus, Search, Filter } from 'lucide-react';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { InputText } from 'primereact/inputtext';

const Tenants: React.FC = () => {
    const dispatch = useAppDispatch();
    const { items, loading } = useAppSelector((state) => state.tenants);

    useEffect(() => {
        dispatch(fetchTenants());
    }, [dispatch]);

    const statusBodyTemplate = (rowData: any) => {
        const status = rowData.status === 'ACTIVE' || rowData.status === true;
        return <Tag value={status ? 'Active' : 'Inactive'} severity={status ? 'success' : 'danger'} className="rounded-full px-3 uppercase text-[10px] font-black tracking-widest" />;
    };

    const actionBodyTemplate = () => {
        return (
            <div className="flex gap-2">
                <Button icon="pi pi-pencil" rounded text className="text-primary-600 hover:bg-primary-50" />
                <Button icon="pi pi-trash" rounded text className="text-rose-500 hover:bg-rose-50" />
            </div>
        );
    };

    const tenantNameTemplate = (rowData: any) => (
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 font-black text-sm border border-primary-100">
                {rowData.tenant_name?.[0].toUpperCase()}
            </div>
            <div className="flex flex-col">
                <span className="font-bold text-slate-900">{rowData.tenant_name}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Code: {rowData.tenant_code}</span>
            </div>
        </div>
    );

    const header = (
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-white rounded-t-3xl border-b border-slate-100">
            <div className="flex items-center gap-4">
                <IconField iconPosition="left">
                    <InputIcon className="pi pi-search text-slate-400" />
                    <InputText placeholder="Search tenants..." className="bg-slate-50 border-transparent text-sm rounded-xl py-2 px-10 focus:ring-primary-500/20" />
                </IconField>
                <Button icon="pi pi-filter" text className="text-slate-400 hover:text-slate-900 bg-slate-50 rounded-xl" />
            </div>
            <Button 
                label="New Tenant" 
                icon="pi pi-plus" 
                className="bg-primary-600 border-none shadow-lg shadow-primary-200 rounded-xl px-6 py-2.5 font-bold hover:bg-primary-700 transition-all font-sans" 
            />
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Tenant Management</h1>
                <p className="text-slate-500 font-medium">Monitor and manage all active workspace subscriptions across the platform.</p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                <DataTable 
                    value={items} 
                    loading={loading} 
                    header={header}
                    className="p-datatable-sm"
                    rowClassName={() => 'border-b border-slate-50 hover:bg-slate-50/50 transition-colors'}
                    responsiveLayout="scroll"
                >
                    <Column header="Tenant Entity" body={tenantNameTemplate} style={{ minWidth: '15rem' }} />
                    <Column field="email" header="Support Contact" style={{ minWidth: '12rem' }} className="text-slate-600 font-bold text-sm" />
                    <Column field="plan_name" header="Current Plan" style={{ minWidth: '10rem' }} className="font-black text-primary-600 uppercase text-[10px] tracking-widest" />
                    <Column field="status" header="Status" body={statusBodyTemplate} style={{ minWidth: '8rem' }} />
                    <Column body={actionBodyTemplate} style={{ minWidth: '8rem', textAlign: 'center' }} />
                </DataTable>
            </div>
        </div>
    );
};

export default Tenants;
