import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    msg: "",
    type: "",
    isVisible: false
}

const alertSlice = createSlice({
    name: "alert",
    initialState,
    reducers: {
        showAlert: (state, action) => {
            state.msg = action.payload.msg;
            state.type = action.payload.type;
            state.isVisible = true;
        },
        hideAlert: (state) => {
            state.msg = "";
            state.type = "";
            state.isVisible = false;
        }
    }
})

export const { showAlert, hideAlert } = alertSlice.actions;
export default alertSlice.reducer;