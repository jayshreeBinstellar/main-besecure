import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AUTH_COOKIES } from '../../../utils/Constants/constants';
import { getCookie, setCookie, deleteCookie } from '../../../utils/functions';
import { AuthState } from '../../types/authenticationTypes';

function loadInitial(): AuthState {
  const token = getCookie(AUTH_COOKIES.AUTH_TOKEN);
  const userRaw = sessionStorage.getItem('superadmin_user');
  const user = userRaw ? JSON.parse(userRaw) : null;

  return { token, user };
}

const initialState: AuthState = loadInitial();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ accessToken: string; refreshToken: string; user: any }>) {
      state.token = action.payload.accessToken;
      state.user = action.payload.user;
      
      sessionStorage.setItem('superadmin_user', JSON.stringify(action.payload.user));
      
      setCookie(AUTH_COOKIES.AUTH_TOKEN, action.payload.accessToken, 1);
      setCookie(AUTH_COOKIES.AUTH_REFRESH_TOKEN, action.payload.refreshToken, 7);
      setCookie(AUTH_COOKIES.ROLE, action.payload.user.role, 7);
    },
    updateUser(state, action: PayloadAction<any>) {
      state.user = { ...state.user, ...action.payload };
      sessionStorage.setItem('superadmin_user', JSON.stringify(state.user));
    },
    logout(state) {
      state.token = null;
      state.user = null;
      sessionStorage.removeItem('superadmin_user');
      deleteCookie(AUTH_COOKIES.AUTH_TOKEN);
      deleteCookie(AUTH_COOKIES.AUTH_REFRESH_TOKEN);
      deleteCookie(AUTH_COOKIES.ROLE);
    },
  },
});

export const { setCredentials, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;
