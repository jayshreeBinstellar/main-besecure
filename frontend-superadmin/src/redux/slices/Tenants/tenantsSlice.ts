import { createSlice } from '@reduxjs/toolkit';
import { fetchTenants, createTenant, updateTenant, deleteTenant } from '../../thunks/Tenants/tenantsThunk';

const initialState = {
  items: [] as any[],
  meta: null as any,
  loading: false,
  error: null as string | null,
};

const tenantsSlice = createSlice({
  name: 'tenants',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTenants.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTenants.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || action.payload; // Fallback for safety
        state.meta = action.payload.meta;
      })
      .addCase(fetchTenants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch tenants';
      })
      .addCase(createTenant.fulfilled, (state, action) => {
        state.items.push(action.payload as never);
        state.loading = false;
        state.error = null;
      })
      .addCase(createTenant.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as any)?.message || action.error.message || 'Failed to create tenant';
      })
      .addCase(updateTenant.fulfilled, (state, action) => {
        const index = state.items.findIndex((t: any) => t.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload as never;
        }
        state.loading = false;
        state.error = null;
      })
      .addCase(updateTenant.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as any)?.message || action.error.message || 'Failed to update tenant';
      })
      .addCase(deleteTenant.fulfilled, (state, action) => {
        state.items = state.items.filter((t: any) => t.id !== action.payload);
        state.loading = false;
        state.error = null;
      })
      .addCase(deleteTenant.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as any)?.message || action.error.message || 'Failed to delete tenant';
      });
  },
});

export default tenantsSlice.reducer;
