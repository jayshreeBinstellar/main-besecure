import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { superAdminApi } from '../../../../services/api';
import befreeLogo from '../../../../assets/befree-logo.jpg';

export const VerifyResetOtp = () => {
  const { t } = useTranslation();
  const location = useLocation() as any;
  const navigate = useNavigate();

  const [email] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await superAdminApi.verifyResetOtp({ email, otp });
      navigate('/reset-password', { state: { email, resetToken: res.data.resetToken } });
    } catch (err: any) {
      setError(err.response?.data?.message || t('invalid_otp'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen flex flex-col justify-center items-center relative font-['Inter',sans-serif] bg-white">
      <div className="w-full max-w-[420px] flex flex-col items-center p-5 -mt-20">
        <img 
          src={befreeLogo} 
          alt="BeFree Logo" 
          className="h-[120px] object-contain mix-blend-multiply mb-2" 
        />
        <h1 className="text-[46px] font-extrabold text-[#333333] mb-4 text-center tracking-[-0.5px]">{t('verify_identity')}</h1>
        <p className="text-center text-[#555] mb-4 text-sm font-medium">{t('enter_reset_code')}</p>
        
        {location.state?.devOtp && (
          <div className="mb-6 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded text-center">
            <p className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">Dev OTP: {location.state.devOtp}</p>
          </div>
        )}

        {error && (
          <div className="w-full p-3 mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-[#888] pl-1 uppercase tracking-wider">{t('target_account')}</span>
            <input 
                type="text" 
                value={email}
                disabled
                className="w-full px-3 py-2.5 border border-[#ddd] bg-slate-50 text-sm font-['Inter',sans-serif] text-[#888] outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-[#888] pl-1 uppercase tracking-wider">{t('reset_access_code')}</span>
            <input 
                type="text" 
                placeholder="000 000" 
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                className="w-full px-3 py-2.5 border border-[#444] rounded-none text-sm font-['Inter',sans-serif] text-[#333] bg-white outline-none placeholder:text-[#ccc] text-center tracking-[0.5em] focus:border-brand-blue"
                required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full p-3 bg-brand-button text-white border border-[#333] rounded-md text-sm font-medium cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50 mt-2"
          >
            {loading ? t('validating') : t('verify_reset_code')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/forgot-password" className="text-brand-blue underline hover:no-underline text-sm font-medium">
            {t('return_to_recovery')}
          </Link>
        </div>
      </div>
 
      <footer className="absolute bottom-[30px] text-xs text-[#555] font-medium flex items-center justify-center w-full">
        &copy; 2026 BeFree BeSecure. {t('all_rights_reserved')}
      </footer>
    </div>
  );
};

