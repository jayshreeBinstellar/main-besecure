import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Message } from 'primereact/message';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { Shield, ArrowRight, UserPlus } from 'lucide-react';
import { tenantApi } from '../../../../services/api';
import { useAppDispatch } from '../../../../redux/hooks';
import { setCredentials } from '../../../../redux/slices/Authentication/authenticationSlice';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await tenantApi.login({ email, password });
      dispatch(setCredentials({ token: response.data.access_token, user: response.data.user }));
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-indigo-600 shadow-xl shadow-indigo-600/20 mb-8">
            <Shield className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-black text-[#1E293B] tracking-tight mb-2 uppercase italic">
            BeSecure<span className="text-indigo-600 not-italic">.</span>SSO
          </h1>
          <p className="text-slate-500 font-semibold tracking-wide uppercase text-xs">
            Tenant Identity Gateway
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
              <div className="flex flex-col gap-2.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Work Email</label>
                <IconField iconPosition="left">
                    <InputIcon className="pi pi-envelope text-slate-400 left-4" />
                    <InputText
                        type="email"
                        placeholder="user@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full rounded-2xl h-14 bg-slate-50/50 border-slate-200 pl-12 focus:shadow-none focus:border-indigo-600 transition-all font-bold text-slate-700"
                    />
                </IconField>
              </div>

              <div className="flex flex-col gap-2.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">Security Code</label>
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
                {loading ? 'Authenticating...' : 'Sign In Now'}
                {!loading && <ArrowRight size={18} />}
              </div>
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-50 text-center space-y-4">
            <Link to="/forgot-password" style={{ textDecoration: 'none' }} className="text-[11px] font-black text-slate-400 hover:text-indigo-600 transition-all uppercase tracking-widest block">
              Recover access credentials
            </Link>
            <Link to="/signup" style={{ textDecoration: 'none' }} className="text-[11px] font-black text-slate-400 hover:text-indigo-600 transition-all uppercase tracking-widest flex items-center justify-center gap-2 group italic">
              <UserPlus size={14} className="group-hover:scale-110 transition-transform" />
              Not registered? Initialize workspace
            </Link>
          </div>
        </div>

        <p className="text-center mt-12 text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] italic opacity-50">
          Cryptography Protected Channel
        </p>
      </div>
    </div>
  );
};


