import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ToastState {
  severity: 'success' | 'info' | 'warn' | 'error' | null;
  summary: string;
  detail: string;
  life?: number;
}

interface UIState {
  toast: ToastState | null;
}

const initialState: UIState = {
  toast: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showToast(state, action: PayloadAction<ToastState>) {
      state.toast = action.payload;
    },
    clearToast(state) {
      state.toast = null;
    },
  },
});

export const { showToast, clearToast } = uiSlice.actions;
export default uiSlice.reducer;
