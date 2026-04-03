import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { superAdminApi } from '../../../../services/api';
import { useAppDispatch } from '../../../../redux/hooks';
import { setCredentials } from '../../../../redux/slices/Authentication/authenticationSlice';
import befreeLogo from '../../../../assets/befree-logo.jpg';

export const OtpLogin = () => {
  const { t } = useTranslation();
  const location = useLocation() as any;
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [email] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);

  React.useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setAttemptsLeft(null);

    try {
      const res = await superAdminApi.verifyOtp({ email, otp });
      dispatch(setCredentials({ 
        accessToken: res.data.accessToken, 
        refreshToken: res.data.refreshToken, 
        user: res.data.user 
      }));
      navigate('/');
    } catch (err: any) {
      // API Interceptor returns error.response.data directly
      const message = err.message || t('otp_verification_failed');
      setError(message);
      
      // Parse attempts remaining
      const attemptMatch = message.match(/(\d+) attempts? remaining/);
      if (attemptMatch) {
        setAttemptsLeft(parseInt(attemptMatch[1]));
      }

      // Parse wait time
      const waitMatch = message.match(/wait (\d+) seconds/);
      if (waitMatch) {
        setCountdown(parseInt(waitMatch[1]));
      }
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
        <h1 className="text-[46px] font-extrabold text-[#333333] mb-4 text-center tracking-[-0.5px]">{t('otp_verification')}</h1>
        <p className="text-center text-[#555] mb-4 text-sm font-medium">{t('validate_identity')}</p>
        
        {location.state?.devOtp && (
          <div className="mb-6 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded text-center">
            <p className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">Dev OTP: {location.state.devOtp}</p>
          </div>
        )}

        {error && (
          <div className="w-full flex flex-col gap-2 mb-4">
            <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded text-center">
              {error}
            </div>
            {attemptsLeft !== null && (
              <div className="flex justify-center items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${attemptsLeft > 1 ? 'bg-orange-500' : 'bg-red-600'} animate-pulse`} />
                <p className="text-[11px] font-black uppercase tracking-widest text-slate-500">
                  {attemptsLeft} {attemptsLeft === 1 ? t('attempt') : t('attempts')} {t('remaining')}
                </p>
              </div>
            )}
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
            <span className="text-[11px] font-bold text-[#888] pl-1 uppercase tracking-wider">{t('access_code')}</span>
            <input 
                type="text" 
                placeholder="000 000" 
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                className="w-full px-4 py-4 border border-[#444] rounded-none text-sm font-['Inter',sans-serif] text-[#333] bg-white outline-none placeholder:text-[#ccc] text-center tracking-[0.5em] focus:border-brand-blue"
                required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading || countdown > 0}
            className="w-full p-3 bg-brand-button text-white border border-[#333] rounded-md text-sm font-medium cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50 mt-2"
          >
            {loading ? t('verifying') : countdown > 0 ? `${t('wait')} ${countdown}s` : t('authorize_entry')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/login" className="text-brand-blue underline hover:no-underline text-sm font-medium">
            {t('back_to_login')}
          </Link>
        </div>
      </div>
 
      <footer className="absolute bottom-[30px] text-xs text-[#555] font-medium flex items-center justify-center w-full">
        &copy; 2026 BeFree BeSecure. {t('all_rights_reserved')}
      </footer>
    </div>
  );
};

