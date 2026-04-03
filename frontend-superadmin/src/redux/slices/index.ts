import { combineReducers } from "@reduxjs/toolkit";
import authenticationReducer from "./Authentication/authenticationSlice";
import tenantsReducer from "./Tenants/tenantsSlice";
import uiReducer from "./UI/uiSlice";

export const rootReducer = combineReducers({
  auth: authenticationReducer,
  tenants: tenantsReducer,
  ui: uiReducer,
});
