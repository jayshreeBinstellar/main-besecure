import React, { useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Toast } from 'primereact/toast';
import { Card } from 'primereact/card';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { useAppDispatch, useAppSelector } from '../../../../redux/hooks';
import { fetchTenants, createTenant, updateTenant, deleteTenant } from '../../../../redux/thunks/Tenants/tenantsThunk';
import { Plus, Edit2, Trash2, Globe, Users, Shield, FileDown } from 'lucide-react';
import { downloadBlob } from '../../../../utils/file-download.util';
import { superAdminApi } from '../../../../services/api';
import PageBreadcrumb from '../../../../components/common/PageBreadcrumb';
import Button from '../../../../components/common/Button';

export const Dashboard = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { items: tenants, loading, error } = useAppSelector((state) => state.tenants);
  const toast = useRef<Toast>(null);
  const [displayDialog, setDisplayDialog] = useState(false);
  const [editingTenant, setEditingTenant] = useState<any>(null);
  const [tenantForm, setTenantForm] = useState({ name: '', subdomain: '', adminEmail: '', adminPassword: '' });

  useEffect(() => {
    dispatch(fetchTenants());
  }, [dispatch]);

  const onSave = async () => {
    try {
      if (editingTenant) {
        await dispatch(updateTenant({ id: editingTenant.id, payload: tenantForm })).unwrap();
        toast.current?.show({ severity: 'success', summary: t('success'), detail: t('tenant_updated'), life: 3000 });
      } else {
        await dispatch(createTenant(tenantForm)).unwrap();
        toast.current?.show({ severity: 'success', summary: t('success'), detail: t('tenant_created'), life: 3000 });
      }
      setDisplayDialog(false);
      setEditingTenant(null);
      setTenantForm({ name: '', subdomain: '', adminEmail: '', adminPassword: '' });
    } catch (err: any) {
      toast.current?.show({ 
        severity: 'error', 
        summary: t('error'), 
        detail: err.message || t('operation_failed'), 
        life: 5000 
      });
    }
  };

  const handleExportExcel = async () => {
    try {
      const res = await superAdminApi.exportTenantsExcel();
      downloadBlob(res.data, 'tenants.xlsx');
    } catch (err) {
      toast.current?.show({ severity: 'error', summary: t('export_failed'), detail: t('failed_export_excel') });
    }
  };

  const handleExportPdf = async () => {
    try {
      const res = await superAdminApi.exportTenantsPdf();
      downloadBlob(res.data, 'tenants.pdf');
    } catch (err) {
      toast.current?.show({ severity: 'error', summary: t('export_failed'), detail: t('failed_export_pdf') });
    }
  };

  const onEdit = (tenant: any) => {
    setEditingTenant(tenant);
    setTenantForm({ name: tenant.name, subdomain: tenant.subdomain, adminEmail: '', adminPassword: '' });
    setDisplayDialog(true);
  };

  const onDelete = async (id: string) => {
    if (window.confirm(t('delete_confirm'))) {
      await dispatch(deleteTenant(id));
    }
  };

  const actionTemplate = (rowData: any) => {
    return (
      <div className="flex gap-2">
        <Button 
          icon={<Edit2 size={16} />} 
          className="p-button-text p-button-info p-0 w-8 h-8" 
          onClick={() => onEdit(rowData)} 
        />
        <Button 
          icon={<Trash2 size={16} />} 
          className="p-button-text p-button-danger p-0 w-8 h-8" 
          onClick={() => onDelete(rowData.id)} 
        />
      </div>
    );
  };

  const statusTemplate = (rowData: any) => {
    return (
      <span className={`px-2 py-1 rounded-full text-xs ${rowData.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
        {rowData.isActive ? t('active') : t('inactive')}
      </span>
    );
  };

  return (
    <div className="p-6 space-y-6">
        <PageBreadcrumb
        pageTitle="Dashboard"
        breadcrumbItems={[
          { label: "Paltfrom", href: "/" },
          // { label: "Dashboard", href: "#" },
          { label: "Dashboard" }
        ]}
        headerAction={
          <Button
            size="sm"
            onClick={() => openModal()}
            startIcon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path d="M5 10H15M10 5V15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          >
            Add widget
          </Button>
        }/>
      <Toast ref={toast} />
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('welcome')}</h1>
          <p className="text-gray-500 mt-1">{t('manageMultiTenantEcosystem')}</p>
        </div>
        <div className="flex gap-3">
          <Button 
            label={t('excel_export')} 
            icon={<FileDown size={18} className="mr-2" />} 
            className="p-button-outlined p-button-success"
            onClick={handleExportExcel}
          />
          <Button 
            label={t('pdf_export')} 
            icon={<FileDown size={18} className="mr-2" />} 
            className="p-button-outlined p-button-danger"
            onClick={handleExportPdf}
          />
          <Button 
            label={t('add_tenant')} 
            icon={<Plus size={18} className="mr-2" />} 
            className="p-button-primary shadow-lg"
            onClick={() => {
              setEditingTenant(null);
              setTenantForm({ name: '', subdomain: '', adminEmail: '', adminPassword: '' });
              setDisplayDialog(true);
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-sm border-0 border-l-4 border-l-blue-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-500 rounded-xl">
              <Globe size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{t('total_tenants')}</p>
              <h3 className="text-2xl font-bold text-gray-900">{tenants.length}</h3>
            </div>
          </div>
        </Card>
        <Card className="shadow-sm border-0 border-l-4 border-l-purple-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-500 rounded-xl">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{t('total_users')}</p>
              <h3 className="text-2xl font-bold text-gray-900">--</h3>
            </div>
          </div>
        </Card>
        <Card className="shadow-sm border-0 border-l-4 border-l-amber-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
              <Shield size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{t('system_health')}</p>
              <h3 className="text-2xl font-bold text-green-600">{t('stable')}</h3>
            </div>
          </div>
        </Card>
      </div>

      <Card className="shadow-sm border-0 overflow-hidden" header={<div className="p-4 border-b font-bold text-lg">{t('tenants_management')}</div>}>
        <DataTable 
          value={tenants} 
          loading={loading} 
          responsiveLayout="stack" 
          className="p-datatable-sm"
          emptyMessage={t('no_tenants_found')}
          rowHover
        >
          <Column field="name" header={t('name')} sortable className="font-medium" />
          <Column field="subdomain" header={t('subdomain')} sortable />
          <Column field="isActive" header={t('status')} body={statusTemplate} sortable />
          <Column body={actionTemplate} header={t('actions')} style={{ width: '100px' }} />
        </DataTable>
      </Card>

      <Dialog 
        header={editingTenant ? t('edit_tenant') : t('add_new_tenant')} 
        visible={displayDialog} 
        style={{ width: '400px' }} 
        onHide={() => setDisplayDialog(false)}
        footer={
          <div className="flex gap-2 justify-end">
            <Button label={t('cancel')} className="p-button-text" onClick={() => setDisplayDialog(false)} />
            <Button label={t('save')} className="p-button-primary" onClick={onSave} />
          </div>
        }
      >
        <div className="space-y-4 pt-4">
          {error && (
            <div className="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm mb-4">
              {error}
            </div>
          )}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-medium text-gray-700">{t('tenant_name')}</label>
            <InputText 
              id="name" 
              value={tenantForm.name} 
              onChange={(e) => setTenantForm({ ...tenantForm, name: e.target.value })} 
              className="w-full"
              placeholder={t('enter_tenant_name')}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="subdomain" className="text-sm font-medium text-gray-700">{t('subdomain')}</label>
            <div className="p-inputgroup">
              <InputText 
                id="subdomain" 
                value={tenantForm.subdomain} 
                onChange={(e) => setTenantForm({ ...tenantForm, subdomain: e.target.value })} 
                placeholder={t('subdomain').toLowerCase()}
              />
              <span className="p-inputgroup-addon bg-gray-50">.besecure.com</span>
            </div>
            {!editingTenant && (
            <>
              <div className="flex flex-col gap-2">
                <label htmlFor="adminEmail" className="text-sm font-medium text-gray-700">{t('admin_email')}</label>
                <InputText 
                  id="adminEmail" 
                  type="email"
                  value={tenantForm.adminEmail} 
                  onChange={(e) => setTenantForm({ ...tenantForm, adminEmail: e.target.value })} 
                  className="w-full"
                  placeholder="admin@tenant.com"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="adminPassword" className="text-sm font-medium text-gray-700">{t('admin_password')}</label>
                <InputText 
                  id="adminPassword" 
                  type="password"
                  value={tenantForm.adminPassword} 
                  onChange={(e) => setTenantForm({ ...tenantForm, adminPassword: e.target.value })} 
                  className="w-full"
                  placeholder="••••••••"
                />
              </div>
            </>
          )}
        </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Dashboard;
