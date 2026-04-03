import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Message } from 'primereact/message';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { UserPlus, ArrowRight, ArrowLeft, Building } from 'lucide-react';
import { getSubdomain, getTenantFrontendUrlForSubdomain } from '../../../../services/api/urls';
import { superAdminApi, tenantApi } from '../../../../services/api';

export const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const currentSubdomain = getSubdomain();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!currentSubdomain) {
        await superAdminApi.registerTenant({
          name: businessName,
          subdomain,
          adminEmail: email,
          adminName: name,
          adminPassword: password,
        });
        window.location.href = `${getTenantFrontendUrlForSubdomain(subdomain)}/login`;
      } else {
        await tenantApi.signup({ name, email, password });
        navigate('/login');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please check details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-indigo-600 shadow-xl shadow-indigo-600/20 mb-8">
            {currentSubdomain ? <UserPlus className="text-white" size={32} /> : <Building className="text-white" size={32} />}
          </div>
          <h1 className="text-4xl font-black text-[#1E293B] tracking-tight mb-2 uppercase italic">
            {currentSubdomain ? 'Join' : 'Start'}<span className="text-indigo-600 not-italic">.</span>{currentSubdomain ? 'Us' : 'Hub'}
          </h1>
          <p className="text-slate-500 font-semibold tracking-wide uppercase text-xs">
            {currentSubdomain ? `Register for ${currentSubdomain}` : 'Provision workspace environment'}
          </p>
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200/50 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.05)]">
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
                <Message
                    severity="error"
                    content={<div className="font-bold text-sm ml-2">{error}</div>}
                    className="w-full justify-content-start border-none bg-rose-50 text-rose-600 rounded-2xl p-4"
                />
            )}

            <div className="space-y-6">
              {!currentSubdomain && (
                <>
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Business Identity</label>
                    <IconField iconPosition="left">
                        <InputIcon className="pi pi-briefcase text-slate-400 left-4" />
                        <InputText
                            placeholder="e.g. Acme Industries"
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            required
                            className="w-full rounded-2xl h-14 bg-slate-50/50 border-slate-200 pl-12 focus:shadow-none focus:border-indigo-600 transition-all font-bold text-slate-700"
                        />
                    </IconField>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Unique Alias</label>
                    <IconField iconPosition="left">
                        <InputIcon className="pi pi-globe text-slate-400 left-4" />
                        <InputText
                            placeholder="e.g. acme-portal"
                            value={subdomain}
                            onChange={(e) => setSubdomain(e.target.value)}
                            required
                            className="w-full rounded-2xl h-14 bg-slate-50/50 border-slate-200 pl-12 focus:shadow-none focus:border-indigo-600 transition-all font-bold text-slate-700 font-sans"
                        />
                    </IconField>
                  </div>
                  <div className="pt-2">
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest pl-1">Administrative Credentialing</p>
                  </div>
                </>
              )}

              <div className="flex flex-col gap-2.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">{currentSubdomain ? 'Full Legal Name' : 'Admin Identity'}</label>
                <IconField iconPosition="left">
                    <InputIcon className="pi pi-user text-slate-400 left-4" />
                    <InputText
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full rounded-2xl h-14 bg-slate-50/50 border-slate-200 pl-12 focus:shadow-none focus:border-indigo-600 transition-all font-bold text-slate-700"
                    />
                </IconField>
              </div>

              <div className="flex flex-col gap-2.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Communication Endpoint</label>
                <IconField iconPosition="left">
                    <InputIcon className="pi pi-envelope text-slate-400 left-4" />
                    <InputText
                        type="email"
                        placeholder="email@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full rounded-2xl h-14 bg-slate-50/50 border-slate-200 pl-12 focus:shadow-none focus:border-indigo-600 transition-all font-bold text-slate-700"
                    />
                </IconField>
              </div>

              <div className="flex flex-col gap-2.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Secure Pass-Key</label>
                <IconField iconPosition="left">
                    <InputIcon className="pi pi-lock text-slate-400 left-4 z-10" />
                    <Password
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        toggleMask
                        feedback={false}
                        placeholder="********"
                        inputClassName="w-full rounded-2xl h-14 bg-slate-50/50 border-slate-200 pl-12 focus:shadow-none focus:border-indigo-600 transition-all font-bold text-slate-700"
                        className="w-full"
                    />
                </IconField>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 border-none font-black tracking-widest text-sm uppercase shadow-lg shadow-indigo-600/25 transition-all active:scale-[0.98]"
            >
              <div className="w-full flex items-center justify-center gap-3">
                {loading ? 'Processing...' : currentSubdomain ? 'Register Instance' : 'Establish Workspace'}
                {!loading && <ArrowRight size={18} />}
              </div>
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-50 text-center">
            <Link to="/login" style={{ textDecoration: 'none' }} className="text-[11px] font-black text-slate-400 hover:text-indigo-600 transition-all uppercase tracking-widest inline-flex items-center gap-2 italic">
              <ArrowLeft size={16} /> Return to Authentication
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};


