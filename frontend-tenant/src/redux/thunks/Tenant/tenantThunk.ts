import { createAsyncThunk } from '@reduxjs/toolkit';
import { tenantApi } from '../../../services/api';

export const fetchTenant = createAsyncThunk('tenant/fetch', async () => {
    const res = await tenantApi.getTenantConfig();
    return res.data;
});
