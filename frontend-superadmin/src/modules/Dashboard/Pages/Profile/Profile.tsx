import React from 'react';
import { Card } from 'primereact/card';
import { User, Mail, Shield, MapPin, Phone, Clock, Fingerprint } from 'lucide-react';
import { InputSwitch } from 'primereact/inputswitch';
import { superAdminApi } from '../../../../services/api';
import { useAppDispatch, useAppSelector } from '../../../../redux/hooks';
import { updateUser } from '../../../../redux/slices/Authentication/authenticationSlice';

const Profile: React.FC = () => {
    const dispatch = useAppDispatch();
    const { user } = useAppSelector((state) => state.auth);
    const [loading2fa, setLoading2fa] = React.useState(false);

    const ProfileItem = ({ icon: Icon, label, value }: { icon: any, label: string, value: string }) => (
        <div className="flex items-center gap-4 p-4 bg-slate-50/50 rounded-2xl border border-slate-100/80">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                <Icon size={20} className="text-primary-600" />
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{label}</p>
                <p className="text-sm font-bold text-slate-900">{value || 'N/A'}</p>
            </div>
        </div>
    );

    const handleToggle2fa = async (e: { value: boolean }) => {
        setLoading2fa(true);
        try {
            await superAdminApi.toggle2fa(e.value);
            dispatch(updateUser({ is2faEnabled: e.value }));
        } catch (error) {
            console.error('Failed to toggle 2FA', error);
        } finally {
            setLoading2fa(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">System Profile</h1>
                <p className="text-slate-500 font-medium">Manage your personal information and platform security settings.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <Card className="lg:col-span-1 border-none shadow-2xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white/80 backdrop-blur-sm">
                    <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-primary-600 to-primary-400 -m-6 mb-8 py-12">
                        <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center border-2 border-white/30 shadow-2xl mb-4 group transition-all duration-500 hover:rotate-6">
                            <User size={48} className="text-white" />
                        </div>
                        <h2 className="text-2xl font-black text-white tracking-tight">{user?.name || 'Super Admin'}</h2>
                        <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md text-white text-[10px] font-black tracking-[0.2em] uppercase rounded-full border border-white/20 mt-2">
                            {user?.role || 'SUPERADMIN'}
                        </span>
                    </div>

                    <div className="space-y-3 pt-4">
                        <p className="text-slate-500 text-sm font-medium leading-relaxed px-2">
                            Dedicated system administrator responsible for platform-wide configurations, security audits, and tenant management.
                        </p>
                    </div>
                </Card>

                {/* Details Grid */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ProfileItem icon={Mail} label="Email Address" value={user?.email} />
                    <ProfileItem icon={Shield} label="Access Level" value={user?.role} />
                    <ProfileItem icon={MapPin} label="Location" value="Main Data Center, System HQ" />
                    <ProfileItem icon={Phone} label="Emergency Phone" value="+1 (555) 902-3481" />
                    <ProfileItem icon={Clock} label="Timezone" value="UTC (Greenwich Mean Time)" />
                    <ProfileItem icon={User} label="Account ID" value={user?.id?.substring(0, 8) + '...'} />
                    
                    {/* 2FA Section */}
                    <div className="md:col-span-2 flex items-center justify-between p-6 bg-primary-50/30 rounded-3xl border border-primary-100/50 mt-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-primary-100">
                                <Fingerprint size={24} className="text-primary-600" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tight">Two-Factor Authentication</h3>
                                <p className="text-sm text-slate-500 font-medium">Add an extra layer of security to your administrative account. Once enabled, you will need a 6-digit OTP to login.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className={`text-[10px] font-black uppercase tracking-widest ${user?.is2faEnabled ? 'text-green-600' : 'text-slate-400'}`}>
                                {user?.is2faEnabled ? 'Active' : 'Disabled'}
                            </span>
                            <InputSwitch 
                                checked={user?.is2faEnabled || false} 
                                onChange={handleToggle2fa} 
                                disabled={loading2fa}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
