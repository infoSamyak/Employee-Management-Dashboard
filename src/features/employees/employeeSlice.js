import { createSlice } from '@reduxjs/toolkit';
import { getEmployees, createEmployee } from './employeeThunks';

const employeeSlice = createSlice({
  name: 'employees',
  initialState: {
    list: [],
    loading: false,
    error: null,
    lastRefreshed: null,
    addLoading: false,
    addError: null,
    addSuccess: false,
  },
  reducers: {
    resetAddStatus(state) {
      state.addError = null;
      state.addSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
        state.lastRefreshed = new Date().toISOString();
      })
      .addCase(getEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createEmployee.pending, (state) => {
        state.addLoading = true;
        state.addError = null;
        state.addSuccess = false;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.addLoading = false;
        state.addSuccess = true;
        state.list = [action.payload, ...state.list];
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.addLoading = false;
        state.addError = action.payload;
      });
  },
});

export const { resetAddStatus } = employeeSlice.actions;
export default employeeSlice.reducer;
