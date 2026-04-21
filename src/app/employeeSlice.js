import { createSlice } from "@reduxjs/toolkit";
const users = [
    { id: 1, name: "Kaan Yılmaz", email: "kaan.yilmaz@techmail.com", phone: "+90 532 111 22 33", position: "Senior Frontend Developer", salary: 125000 },
    { id: 2, name: "Canan Özkan", email: "canan.ozkan@cloudnet.io", phone: "+90 542 222 33 44", position: "DevOps Engineer", salary: 140000 },
    { id: 3, name: "Murat Engin", email: "m.engin@dataflow.com", phone: "+90 505 333 44 55", position: "Data Scientist", salary: 115000 },
    { id: 4, name: "Selin Aksoy", email: "selin.aksoy@designhub.co", phone: "+90 555 444 55 66", position: "UI/UX Designer", salary: 95000 },
    { id: 5, name: "Arda Tüzün", email: "arda.tuzun@backend.dev", phone: "+90 533 555 66 77", position: "Backend Developer", salary: 110000 }
];
const loadFormStorage = () => {
    try {
        const data = localStorage.getItem('employee');
        const parsedData = data ? JSON.parse(data) : null;

        // Return default users if storage is empty or not an array.
        // Depo boşsa veya bir dizi değilse varsayılan kullanıcıları döndür.
        return Array.isArray(parsedData) && parsedData.length > 0 ? parsedData : users;
    } catch (error) {
        console.error("Storage loading error:", error);
        return users;
    }
}

const initialState = {
    employees: loadFormStorage(),
    searchTerm: "",
    selectedEmployee: null,
    isOpen: false,
    sortBy: 'default'
}

const employeeSlice = createSlice({
    name: "employee",
    initialState,
    reducers: {
        openModal: (state) => {
            state.isOpen = true;
        },
        closeModal: (state) => {
            state.isOpen = false;
            state.selectedEmployee = null;
        },
        addEmployee: (state, action) => {
            const newEmployee = { id: Date.now(), ...action.payload };
            state.employees.push(newEmployee);
        },
        setSelectedEmployee: (state, action) => {
            state.selectedEmployee = action.payload;
        },
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload;
        },
        updateEmployee: (state, action) => {
            const { id, data } = action.payload;
            const employe = state.employees.find(emp => emp.id === id);
            if (employe) {
                Object.assign(employe, data)
            }
        },
        deleteEmployee: (state, action) => {
            state.employees = state.employees.filter(
                emp => emp.id !== action.payload
            )
        }
    }
})

export const {
    openModal,
    closeModal,
    addEmployee,
    setSelectedEmployee,
    setSearchTerm,
    setSortBy,
    updateEmployee,
    deleteEmployee
} = employeeSlice.actions;
export default employeeSlice.reducer;