import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchEmployees, addEmployee } from '../../services/employeeService';

export const getEmployees = createAsyncThunk('employees/getEmployees', async (_, thunkAPI) => {
  try {
    const response = await fetchEmployees();
    return response.data.users;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

export const createEmployee = createAsyncThunk('employees/createEmployee', async (data, thunkAPI) => {
  try {
    const response = await addEmployee(data);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});
