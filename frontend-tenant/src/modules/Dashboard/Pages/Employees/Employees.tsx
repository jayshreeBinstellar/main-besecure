import React, { useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { Button } from 'primereact/button';
import { useAppDispatch, useAppSelector } from '../../../../redux/hooks';
import { fetchEmployees } from '../../../../redux/thunks/Tenant/employeesThunk';
import { Users, UserPlus, Search, Filter, Shield } from 'lucide-react';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { InputText } from 'primereact/inputtext';

const Employees: React.FC = () => {
    const dispatch = useAppDispatch();
    const { items, loading } = useAppSelector((state) => state.employees);

    useEffect(() => {
        dispatch(fetchEmployees());
    }, [dispatch]);

    const statusBodyTemplate = (rowData: any) => {
        return <Tag value={rowData.status ? 'Active' : 'Inactive'} severity={rowData.status ? 'success' : 'danger'} className="rounded-full px-3 uppercase text-[10px] font-black tracking-widest" />;
    };

    const roleBodyTemplate = (rowData: any) => {
        return (
            <div className="flex items-center gap-2">
                <Shield size={14} className="text-indigo-500" />
                <span className="font-black text-indigo-600 uppercase text-[10px] tracking-widest">{rowData.userType || 'END_USER'}</span>
            </div>
        );
    };

    const userNameTemplate = (rowData: any) => (
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-bold text-sm border border-indigo-100">
                {rowData.name?.[0].toUpperCase()}
            </div>
            <div className="flex flex-col">
                <span className="font-bold text-slate-900">{rowData.name}</span>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-tight">{rowData.email}</span>
            </div>
        </div>
    );

    const header = (
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-white rounded-t-3xl border-b border-slate-100">
            <div className="flex items-center gap-4">
                <IconField iconPosition="left">
                    <InputIcon className="pi pi-search text-slate-400" />
                    <InputText placeholder="Search employees..." className="bg-slate-50 border-transparent text-sm rounded-xl py-2 px-10 focus:ring-indigo-500/20 w-64" />
                </IconField>
                <Button icon="pi pi-filter" text className="text-slate-400 hover:text-slate-900 bg-slate-50 rounded-xl" />
            </div>
            <Button 
                label="Add Employee" 
                icon="pi pi-user-plus" 
                className="bg-indigo-600 border-none shadow-lg shadow-indigo-200 rounded-xl px-6 py-2.5 font-bold hover:bg-indigo-700 transition-all text-sm" 
            />
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Employee Directory</h1>
                <p className="text-slate-500 font-medium">Manage workforce access, roles, and departmental assignments.</p>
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
                    <Column header="Employee" body={userNameTemplate} style={{ minWidth: '15rem' }} />
                    <Column header="Role Type" body={roleBodyTemplate} style={{ minWidth: '10rem' }} />
                    <Column field="createdAt" header="Joined Date" body={(rowData) => new Date(rowData.createdAt).toLocaleDateString()} style={{ minWidth: '10rem' }} className="text-slate-600 font-bold text-sm" />
                    <Column field="status" header="Status" body={statusBodyTemplate} style={{ minWidth: '8rem' }} />
                    <Column body={() => (
                        <div className="flex gap-2">
                            <Button icon="pi pi-pencil" rounded text className="text-indigo-600 hover:bg-indigo-50" />
                            <Button icon="pi pi-trash" rounded text className="text-rose-500 hover:bg-rose-50" />
                        </div>
                    )} style={{ minWidth: '8rem', textAlign: 'center' }} />
                </DataTable>
            </div>
        </div>
    );
};

export default Employees;
