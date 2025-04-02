import { Employee } from '@/Types/Company/Roles/Employee';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface EmployeeState {
    employees: Employee[];
    loading: boolean;
    error: string | null;
}

const initialState: EmployeeState = {
    employees: [],
    loading: false,
    error: null,
};

const employeeSlice = createSlice({
    name: 'employee',
    initialState,
    reducers: {
        setEmployees(state, action: PayloadAction<Employee[]>) {
            state.employees = action.payload;
            state.error = null;
        },
        addEmployee(state, action: PayloadAction<Employee>) {
            state.employees.push(action.payload);
        },
        updateEmployee(state, action: PayloadAction<Partial<Employee>>) {
            const index = state.employees.findIndex(employee => employee._id === action.payload._id);
            if (index !== -1) {
                state.employees[index] = { ...state.employees[index], ...action.payload };
            }
        },
        removeEmployee(state, action: PayloadAction<string>) {
            state.employees = state.employees.filter(employee => employee._id !== action.payload);
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        clearEmployee(state) {
            state.employees = [];
            state.error = null;
        },
        setError(state, action: PayloadAction<string>) {
            state.error = action.payload;
        },
    },
});

export const { setEmployees, addEmployee, updateEmployee, removeEmployee, setLoading, setError, clearEmployee } = employeeSlice.actions;

export default employeeSlice.reducer;
