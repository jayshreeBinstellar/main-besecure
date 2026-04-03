import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { superAdminApi } from '../../../../services/api';
import { useAppDispatch } from '../../../../redux/hooks';
import { setCredentials } from '../../../../redux/slices/Authentication/authenticationSlice';
import befreeLogo from '../../../../assets/befree-logo.jpg';

export const Login = () => {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Mapping 'username' from UI to 'email' expected by the current backend
      const response = await superAdminApi.login({ email: username, password });

      if (response.data?.requiresOtp) {
        navigate('/otp', { state: { email: username, devOtp: response.data.devOtp } });
        return;
      }

      // Interceptor now unwraps `{ data: { access_token, user } }` into `{ access_token, user }`
      const token = response.data?.accessToken;
      
      if (!token) {
        console.error('Login Error: No accessToken in unwrapped response', response.data);
        setError(t('login_token_error'));
        return;
      }

      dispatch(setCredentials({ 
        accessToken: response.data.accessToken, 
        refreshToken: response.data.refreshToken, 
        user: response.data.user 
      }));
      
      // Handle Remember Me if needed (e.g., save to localStorage)
      if (rememberMe) {
        localStorage.setItem('remembered_user', username);
      } else {
        localStorage.removeItem('remembered_user');
      }

      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || t('login_failed'));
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
        <h1 className="text-[46px] font-extrabold text-[#333333] mb-8 text-center tracking-[-0.5px]">Besecure</h1>
        
        {error && (
          <div className="w-full p-3 mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <input 
            type="text" 
            placeholder={t('email')} 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2.5 border border-[#444] rounded-none text-sm font-['Inter',sans-serif] text-[#333] bg-white outline-none placeholder:text-[#666] placeholder:font-medium focus:border-brand-blue"
            required 
          />
          <input 
            type="password" 
            placeholder={t('password')} 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2.5 border border-[#444] rounded-none text-sm font-['Inter',sans-serif] text-[#333] bg-white outline-none placeholder:text-[#666] placeholder:font-medium focus:border-brand-blue"
            required 
          />
          <div className="flex justify-between items-center text-[13px] font-medium -mt-1 mb-2">
            <label className="flex items-center gap-2 text-[#444] cursor-pointer">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="m-0 w-3.5 h-3.5 border border-[#444] rounded-[2px] cursor-pointer"
              />
              {t('remember_me')}
            </label>
            <Link to="/forgot-password" className="text-brand-blue underline hover:no-underline">{t('forgot_password')}</Link>
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full p-3 bg-brand-button text-white border border-[#333] rounded-md text-sm font-medium cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? t('authenticating') : t('login')}
          </button>
        </form>
      </div>
 
      <footer className="absolute bottom-[30px] text-xs text-[#555] font-medium flex items-center justify-center w-full">
        &copy; 2026 BeFree BeSecure. {t('all_rights_reserved')}
      </footer>
    </div>
  );
};

