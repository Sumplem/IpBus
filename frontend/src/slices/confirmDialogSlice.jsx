import { createSlice } from "@reduxjs/toolkit";

const confirmDialogSlice = createSlice({
    name: "confirmDialog",
    initialState: {
        isOpen: false,
        message: "",
    },
    reducers: {
        openConfirmDialog: (state, action) => {
            state.isOpen = true;
            state.message = action.payload;
        },
        confirmAction: (state) => {
            state.isOpen = false;
            state.message = "";
        },
        cancelAction: (state) => {
            state.isOpen = false;
            state.message = "";
        },
    },
});

export const { openConfirmDialog, confirmAction, cancelAction } =
    confirmDialogSlice.actions;

export default confirmDialogSlice.reducer;
