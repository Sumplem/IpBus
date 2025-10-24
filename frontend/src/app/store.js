import { configureStore } from "@reduxjs/toolkit";
import loginSlice from "../slices/loginSlice";
import confirmDialogSlice from "../slices/confirmDialogSlice";
import alertDialogSlice from "../slices/alertDialogSlice";

export const store = configureStore({
    reducer: {
        login: loginSlice,
        confirmDialog: confirmDialogSlice,
        alertDialog: alertDialogSlice,
    },
});
