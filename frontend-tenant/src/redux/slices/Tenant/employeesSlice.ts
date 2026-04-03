import { createSlice } from '@reduxjs/toolkit';
import { fetchEmployees } from '../../thunks/Tenant/employeesThunk';

const initialState = {
  items: [],
  loading: false,
  error: null as string | null,
};

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch employees';
      });
  },
});

export default employeesSlice.reducer;
