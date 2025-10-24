import { createSlice } from "@reduxjs/toolkit";

const alertDialogSlice = createSlice({
    name: "alertDialog",
    initialState: {
        isOpen: false,
        message: "",
    },
    reducers: {
        openAlertDialog: (state, action) => {
            state.isOpen = true;
            state.message = action.payload;
        },
        closeAlertDialog: (state) => {
            state.isOpen = false;
            state.message = "";
        },
    },
});

export const { openAlertDialog, closeAlertDialog } = alertDialogSlice.actions;
export default alertDialogSlice.reducer;
