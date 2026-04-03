import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState } from '../../types/authenticationTypes';
import { getCookie, setCookie, deleteCookie } from '../../../utils/functions';
import { AUTH_COOKIES } from '../../../utils/Constants/constants';

function loadInitial(): AuthState {
  const authData = getCookie(AUTH_COOKIES.AUTH_TOKEN);
  const token = typeof authData === 'object' ? authData?.token : authData;
  const userRaw = localStorage.getItem('tenant_user');
  const user = userRaw ? JSON.parse(userRaw) : null;

  return { token: token || null, user };
}

const initialState: AuthState = loadInitial();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; user: any }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      
      // Store in cookie and localStorage
      setCookie(AUTH_COOKIES.AUTH_TOKEN, { token: action.payload.token }, 7);
      localStorage.setItem('tenant_user', JSON.stringify(action.payload.user));
    },
    logout(state) {
      state.token = null;
      state.user = null;
      
      deleteCookie(AUTH_COOKIES.AUTH_TOKEN);
      localStorage.removeItem('tenant_user');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
