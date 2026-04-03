import { createAsyncThunk } from '@reduxjs/toolkit';
import { tenantApi } from '../../../services/api';

export const fetchEmployees = createAsyncThunk('employees/fetch', async () => {
    const res = await tenantApi.listApplications(); // Mapping this temporarily as per existing pattern
    return res.data;
});
