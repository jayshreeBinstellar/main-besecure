import React, { useEffect } from 'react';
import { Card } from 'primereact/card';
import { useAppDispatch, useAppSelector } from '../../../../redux/hooks';
import { fetchTenant } from '../../../../redux/thunks/Tenant/tenantThunk';
import { Building2, Users, Shield, LayoutGrid } from 'lucide-react';

export const Dashboard = () => {
  const dispatch = useAppDispatch();
  const { config, loading } = useAppSelector((state: any) => state.tenant);
  const { user } = useAppSelector((state: any) => state.auth);

  useEffect(() => {
    dispatch(fetchTenant());
  }, [dispatch]);

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name || 'User'}
          </h1>
          <p className="text-gray-500 mt-1">
            {config?.name || 'Tenant'} - Operational Dashboard
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-sm border-0 border-l-4 border-l-blue-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-500 rounded-xl">
              <Building2 size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Organization</p>
              <h3 className="text-lg font-bold text-gray-900 truncate w-32">
                {config?.name || 'Loading...'}
              </h3>
            </div>
          </div>
        </Card>
        
        <Card className="shadow-sm border-0 border-l-4 border-l-purple-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-500 rounded-xl">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Users</p>
              <h3 className="text-2xl font-bold text-gray-900">--</h3>
            </div>
          </div>
        </Card>

        <Card className="shadow-sm border-0 border-l-4 border-l-amber-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
              <LayoutGrid size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Active Modules</p>
              <h3 className="text-2xl font-bold text-gray-900">8</h3>
            </div>
          </div>
        </Card>

        <Card className="shadow-sm border-0 border-l-4 border-l-green-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-500 rounded-xl">
              <Shield size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Security Score</p>
              <h3 className="text-2xl font-bold text-green-600">98%</h3>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Quick Actions" className="shadow-sm border-0">
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors gap-2 border-2 border-transparent hover:border-blue-200">
              <Users className="text-blue-500" />
              <span className="text-sm font-medium">Add User</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors gap-2 border-2 border-transparent hover:border-blue-200">
              <Building2 className="text-purple-500" />
              <span className="text-sm font-medium">Settings</span>
            </button>
          </div>
        </Card>
        
        <Card title="Tenant Information" className="shadow-sm border-0">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Plan</span>
              <span className="text-sm font-semibold px-2 py-1 bg-blue-50 text-blue-600 rounded">Enterprise</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
              <span className="text-sm text-gray-500">Subdomain</span>
              <span className="text-sm font-medium">{config?.subdomain}.besecure.com</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-500">Status</span>
              <span className="text-sm text-green-600 font-bold">Active</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
