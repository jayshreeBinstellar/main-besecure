import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { superAdminApi } from '../../../../services/api';
import befreeLogo from '../../../../assets/befree-logo.jpg';

export const ForgotPassword = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await superAdminApi.forgotPassword(email);
      navigate('/verify-reset-otp', { state: { email, devOtp: res.data.devOtp } });
    } catch (err: any) {
      setError(err.response?.data?.message || t('failed_to_send_otp'));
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
        <h1 className="text-[46px] font-extrabold text-[#333333] mb-4 text-center tracking-[-0.5px]">{t('recover_password')}</h1>
        <p className="text-center text-[#555] mb-8 text-sm font-medium">{t('request_reset_code')}</p>

        {error && (
          <div className="w-full p-3 mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <input 
            type="email" 
            placeholder={t('email')} 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2.5 border border-[#444] rounded-none text-sm font-['Inter',sans-serif] text-[#333] bg-white outline-none placeholder:text-[#666] placeholder:font-medium focus:border-brand-blue"
            required 
          />
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full p-3 bg-brand-button text-white border border-[#333] rounded-md text-sm font-medium cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? t('transmitting') : t('send_reset_code')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/login" className="text-brand-blue underline hover:no-underline text-sm font-medium">
            {t('back_to_auth')}
          </Link>
        </div>
      </div>
 
      <footer className="absolute bottom-[30px] text-xs text-[#555] font-medium flex items-center justify-center w-full">
        &copy; 2026 BeFree BeSecure. {t('all_rights_reserved')}
      </footer>
    </div>
  );
};

