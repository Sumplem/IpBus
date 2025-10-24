import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { store } from "../../app/store";
import {
    closeAlertDialog,
    openAlertDialog,
} from "../../slices/alertDialogSlice";
import Button from "./Button";

let alertDialogResolver = null;

// eslint-disable-next-line react-refresh/only-export-components
export const showAlert = (message) => {
    return new Promise((resolve) => {
        alertDialogResolver = resolve;
        store.dispatch(openAlertDialog(message));
    });
};

function AlertDialog() {
    const dispatch = useDispatch();
    const { isOpen, message } = useSelector((state) => state.alertDialog);
    const dialogRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            dialogRef.current?.showModal(); // Show the dialog
        } else {
            dialogRef.current?.close(); // Close the dialog
        }
    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            className="bg-white border-black border-2 rounded-xl"
        >
            <div className="flex flex-col w-col-num-4 gap-8 p-3">
                <div>{message}</div>
                <div className="flex flex-row gap-2 justify-end">
                    <Button
                        color="green"
                        onClick={() => {
                            dispatch(closeAlertDialog());
                            if (alertDialogResolver) alertDialogResolver(true);
                        }}
                    >
                        Ok
                    </Button>
                </div>
            </div>
        </dialog>
    );
}

export default AlertDialog;
