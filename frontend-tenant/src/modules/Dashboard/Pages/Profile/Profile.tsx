import React from 'react';
import { Card } from 'primereact/card';
import { useAppSelector } from '../../../../redux/hooks';
import { User, Mail, Shield, MapPin, Building, Globe } from 'lucide-react';

const Profile: React.FC = () => {
    const { user } = useAppSelector((state) => state.auth);
    const { tenant } = useAppSelector((state) => state.tenant);

    const ProfileItem = ({ icon: Icon, label, value }: { icon: any, label: string, value: string }) => (
        <div className="flex items-center gap-4 p-4 bg-slate-50/50 rounded-2xl border border-slate-100/80">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                <Icon size={20} className="text-indigo-600" />
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{label}</p>
                <p className="text-sm font-bold text-slate-900">{value || 'N/A'}</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2 shadow-sm p-4 bg-white rounded-2xl">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">User Account</h1>
                <p className="text-slate-500 font-medium">Manage your personal profile and workspace membership details.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <Card className="lg:col-span-1 border-none shadow-2xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white">
                    <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-indigo-700 to-indigo-500 -m-6 mb-8 py-12">
                        <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center border-2 border-white/30 shadow-2xl mb-4 group transition-all duration-500 hover:rotate-6">
                            <User size={48} className="text-white" />
                        </div>
                        <h2 className="text-2xl font-black text-white tracking-tight">{user?.full_name || user?.name || 'Workspace User'}</h2>
                        <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md text-white text-[10px] font-black tracking-[0.2em] uppercase rounded-full border border-white/20 mt-2">
                            {user?.user_type || 'ADMIN'}
                        </span>
                    </div>

                    <div className="space-y-3 pt-4 text-center">
                        <div className="flex items-center justify-center gap-2 text-indigo-600 font-black text-xs uppercase tracking-widest">
                            <Building size={14} />
                            <span>{tenant?.name || 'My Workspace'}</span>
                        </div>
                    </div>
                </Card>

                {/* Details Grid */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ProfileItem icon={Mail} label="Email Address" value={user?.email} />
                    <ProfileItem icon={Shield} label="User Type" value={user?.user_type} />
                    <ProfileItem icon={Globe} label="Workspace" value={tenant?.name} />
                    <ProfileItem icon={MapPin} label="Location" value={user?.city ? `${user.city}, ${user.country}` : 'N/A'} />
                    <ProfileItem icon={User} label="Login Name" value={user?.login_name} />
                    <ProfileItem icon={Shield} label="ID Status" value={user?.status ? 'VERIFIED' : 'PENDING'} />
                </div>
            </div>
        </div>
    );
};

export default Profile;
