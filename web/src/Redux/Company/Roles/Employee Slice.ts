import { Employee } from '@/Types/Company/Roles/Employee';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface EmployeeState {
    employees: Employee[];
    employee: Employee | null;
    loading: boolean;
    error: string | null;
}

const initialState: EmployeeState = {
    employees: [],
    employee: null,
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
            if (!action.payload._id) return;

            const index = state.employees.findIndex(employee => employee._id === action.payload._id);
            if (index !== -1) {
                state.employees[index] = { ...state.employees[index], ...action.payload };
            }

            if (state.employee?._id === action.payload._id) {
                state.employee = { ...state.employee, ...action.payload };
            }
        },
        removeEmployee(state, action: PayloadAction<string>) {
            state.employees = state.employees.filter(employee => employee._id !== action.payload);
            if (state.employee?._id === action.payload) {
                state.employee = null;
            }
        },
        setEmployee(state, action: PayloadAction<Employee | null>) {
            state.employee = action.payload;
            state.error = null;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        clearEmployees(state) {
            state.employees = [];
            state.employee = null;
            state.error = null;
        },
        setError(state, action: PayloadAction<string>) {
            state.error = action.payload;
        },
    },
});

export const {
    setEmployees,
    addEmployee,
    updateEmployee,
    removeEmployee,
    setEmployee,
    setLoading,
    setError,
    clearEmployees
} = employeeSlice.actions;

export default employeeSlice.reducer;