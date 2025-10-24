import { useEffect, useRef } from "react";
import { useContext } from "react";
import { useState } from "react";
import { createContext } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const ModalContext = createContext({
    open: false,
    setOpen: () => {},
    closeModal: () => {},
});

function Modal({ children, button, isOpen = false, ...probs }) {
    const [open, setOpen] = useState(isOpen);
    const modalRef = useRef();
    const childRef = useRef();

    useEffect(() => {
        setOpen(isOpen);
    }, [isOpen]);

    useEffect(() => {
        function close(e) {
            if (!childRef.current.contains(e.target)) {
                setOpen(false);
            }
        }

        if (open) {
            modalRef.current.showModal();
            document.addEventListener("mousedown", close);
        } else {
            modalRef.current.close();
        }

        return function removeListener() {
            document.removeEventListener("mousedown", close);
        };
    }, [open]);

    const closeModal = () => {
        modalRef.current.close();
        setOpen(false);
    };

    return (
        <ModalContext.Provider value={{ open, setOpen, closeModal }}>
            {button}
            <dialog
                ref={modalRef}
                className={`${probs.className} -z-50`}
                {...probs}
            >
                <div ref={childRef} className="z-0">
                    {children}
                </div>
            </dialog>
        </ModalContext.Provider>
    );
}

function ModalButton({ children, ...probs }) {
    const { open, setOpen } = useContext(ModalContext);

    return (
        <div
            onClick={() => {
                document.querySelectorAll("dialog").forEach((dialog) => {
                    if (dialog.open) dialog.close();
                });
                setOpen(!open);
            }}
            {...probs}
        >
            {children}
        </div>
    );
}

Modal.Button = ModalButton;

export default Modal;
