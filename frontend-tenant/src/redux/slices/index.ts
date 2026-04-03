import { combineReducers } from "@reduxjs/toolkit";
import authenticationReducer from "./Authentication/authenticationSlice";
import tenantReducer from "./Tenant/tenantSlice";
import employeesReducer from "./Tenant/employeesSlice";

export const rootReducer = combineReducers({
  auth: authenticationReducer,
  tenant: tenantReducer,
  employees: employeesReducer,
});
