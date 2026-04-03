import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Message } from 'primereact/message';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { tenantApi } from '../../../../services/api';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo(null);
    setLoading(true);

    try {
      const res = await tenantApi.forgotPassword(email);
      setInfo(`OTP sent. (Dev OTP: ${res.data.devOtp})`);
      navigate('/verify-otp', { state: { email } });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200/50 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6 border border-indigo-100/50">
              <Mail size={28} />
            </div>
            <h1 className="text-3xl font-black text-[#1E293B] uppercase tracking-tighter italic">
              Recovery <span className="text-indigo-600 not-italic">Portal</span>
            </h1>
            <p className="text-slate-500 text-sm font-medium italic mt-1">Initialize access credentials restoration.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
                <Message
                    severity="error"
                    content={<div className="font-bold text-sm ml-2">{error}</div>}
                    className="w-full justify-content-start border-none bg-rose-50 text-rose-600 rounded-2xl p-4"
                />
            )}
            {info && (
                <Message
                    severity="success"
                    content={<div className="font-bold text-sm ml-2">{info}</div>}
                    className="w-full justify-content-start border-none bg-indigo-50 text-indigo-700 rounded-2xl p-4"
                />
            )}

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

            <Button type="submit" disabled={loading} className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 border-none font-black tracking-widest text-sm uppercase shadow-lg shadow-indigo-600/25 transition-all">
              <div className="w-full flex items-center justify-center gap-3">
                {loading ? 'Transmitting...' : 'Dispatch Reset Code'}
                {!loading && <ArrowRight size={18} />}
              </div>
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-50 text-center">
            <Link to="/login" style={{ textDecoration: 'none' }} className="text-[11px] font-black text-slate-400 hover:text-indigo-600 transition-all uppercase tracking-widest inline-flex items-center gap-2 italic">
              <ArrowLeft size={16} /> Return to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

