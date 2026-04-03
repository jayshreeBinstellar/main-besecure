import { createSlice } from '@reduxjs/toolkit';
import { fetchTenant } from '../../thunks/Tenant/tenantThunk';

const initialState = {
  config: null as any,
  tenant: null as any, // For compatibility with layout
  loading: false,
  error: null as string | null,
};

const tenantSlice = createSlice({
  name: 'tenant',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTenant.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTenant.fulfilled, (state, action) => {
        state.loading = false;
        state.config = action.payload;
        state.tenant = action.payload; // Sync both for compatibility
      })
      .addCase(fetchTenant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch tenant config';
      });
  },
});

export default tenantSlice.reducer;
