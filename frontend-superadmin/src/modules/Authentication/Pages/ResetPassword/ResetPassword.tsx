import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { superAdminApi } from '../../../../services/api';
import befreeLogo from '../../../../assets/befree-logo.jpg';

export const ResetPassword = () => {
  const { t } = useTranslation();
  const location = useLocation() as any;
  const navigate = useNavigate();

  const [email] = useState(location.state?.email || '');
  const [resetToken] = useState(location.state?.resetToken || '');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await superAdminApi.resetPassword({ email, resetToken, newPassword });
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || t('failed_to_reset'));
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
        <h1 className="text-[46px] font-extrabold text-[#333333] mb-4 text-center tracking-[-0.5px]">{t('secure_reset')}</h1>
        <p className="text-center text-[#555] mb-8 text-sm font-medium">{t('define_credentials')}</p>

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
            <span className="text-[11px] font-bold text-[#888] pl-1 uppercase tracking-wider">{t('reset_identifier')}</span>
            <input 
                type="text" 
                value={resetToken}
                disabled
                className="w-full px-3 py-2.5 border border-[#ddd] bg-slate-50 text-sm font-['Inter',sans-serif] text-[#888] outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-[#888] pl-1 uppercase tracking-wider">{t('new_security_code')}</span>
            <input 
                type="password" 
                placeholder="Min. 8 characters" 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#444] rounded-none text-sm font-['Inter',sans-serif] text-[#333] bg-white outline-none placeholder:text-[#ccc] focus:border-brand-blue"
                required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full p-3 bg-brand-button text-white border border-[#333] rounded-md text-sm font-medium cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50 mt-2"
          >
            {loading ? t('updating') : t('confirm_access_update')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/login" className="text-brand-blue underline hover:no-underline text-sm font-medium">
            {t('return_to_signin')}
          </Link>
        </div>
      </div>
 
      <footer className="absolute bottom-[30px] text-xs text-[#555] font-medium flex items-center justify-center w-full">
        &copy; 2026 BeFree BeSecure. {t('all_rights_reserved')}
      </footer>
    </div>
  );
};

