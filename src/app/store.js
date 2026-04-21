import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from './employeeSlice'
import alertReducer from './alertSlice'

export const store = configureStore({
    reducer: {
        employee: employeeReducer,
        alert: alertReducer

    }
})

//Local Storage Save
store.subscribe(() => {
    const state = store.getState()
    localStorage.setItem('employee', JSON.stringify(state.employee.employees))
})