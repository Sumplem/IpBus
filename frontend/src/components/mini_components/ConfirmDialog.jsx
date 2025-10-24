import { useDispatch, useSelector } from "react-redux";
import {
    cancelAction,
    confirmAction,
    openConfirmDialog,
} from "../../slices/confirmDialogSlice";
import { store } from "../../app/store";
import { useEffect, useRef } from "react";
import Button from "./Button";

let confrimBoxResolver = null;

// eslint-disable-next-line react-refresh/only-export-components
export const showConfirm = (message) => {
    return new Promise((resolve) => {
        confrimBoxResolver = resolve;
        store.dispatch(openConfirmDialog(message));
    });
};

function ConfirmDialog() {
    const dispatch = useDispatch();
    const { isOpen, message } = useSelector((state) => state.confirmDialog);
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
            className="bg-white border-black w-col-num-4 border-2 rounded-xl"
        >
            <div className="flex flex-col gap-8 p-3">
                <div>{message}</div>
                <div className="flex flex-row gap-2 justify-between">
                    <Button
                        color="green"
                        onClick={() => {
                            dispatch(confirmAction());
                            if (confrimBoxResolver) confrimBoxResolver(true);
                        }}
                    >
                        Xác nhận
                    </Button>
                    <Button
                        color="red"
                        onClick={() => {
                            dispatch(cancelAction());
                            if (confrimBoxResolver) confrimBoxResolver(false);
                        }}
                    >
                        Hủy
                    </Button>
                </div>
            </div>
        </dialog>
    );
}

export default ConfirmDialog;
