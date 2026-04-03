import { createAsyncThunk } from '@reduxjs/toolkit';
import { superAdminApi } from '../../../services/api';

export const fetchTenants = createAsyncThunk('tenants/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await superAdminApi.listTenants();
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const createTenant = createAsyncThunk('tenants/create', async (payload: any, { rejectWithValue }) => {
  try {
    const res = await superAdminApi.createTenant(payload);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const updateTenant = createAsyncThunk('tenants/update', async (args: { id: string; payload: any }, { rejectWithValue }) => {
  try {
    const res = await superAdminApi.updateTenant(args.id, args.payload);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const deleteTenant = createAsyncThunk('tenants/delete', async (id: string, { rejectWithValue }) => {
  try {
    await superAdminApi.deleteTenant(id);
    return id;
  } catch (err: any) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});
