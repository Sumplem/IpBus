import { useContext, useEffect, useRef, useState, createContext } from "react";

const DropdownContext = createContext({
    open: false,
    value: null,
    discribeValue: null,
    dropUp: false,
    setOpen: () => {},
    setValue: () => {},
    setDiscribeValue: () => {},
});

function Dropdown({
    children,
    name,
    inputId,
    className = "",
    onValueChange,
    required = false,
    ...props
}) {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState();
    const [discribeValue, setDiscribeValue] = useState();
    const [dropUp, setDropUp] = useState(false);
    const dropdownRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (open && dropdownRef.current) {
            const rect = dropdownRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;

            setDropUp(spaceBelow < 150); // Adjust threshold as needed
        }
        function close(e) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target)
            ) {
                setOpen(false);
            }
        }
        if (open) {
            window.addEventListener("click", close);
        }
        return () => window.removeEventListener("click", close);
    }, [open]);

    useEffect(() => {
        const form = inputRef.current?.form; // Get the parent form element
        if (!form) return;

        const handleReset = () => {
            setValue(null); // Reset the dropdown's value
            setDiscribeValue(null); // Reset the dropdown's display value
        };

        form.addEventListener("reset", handleReset);
        return () => form.removeEventListener("reset", handleReset);
    }, []);

    useEffect(() => {
        if (typeof onValueChange === "function") onValueChange(value);
        if (value === "") {
            setDiscribeValue(null);
        }
    }, [value]);

    return (
        <DropdownContext.Provider
            value={{
                open,
                value,
                discribeValue,
                dropUp,
                setOpen,
                setValue,
                setDiscribeValue,
            }}
        >
            <div
                ref={dropdownRef}
                className={`relative ${className}`}
                {...props}
            >
                <input
                    ref={inputRef}
                    name={name}
                    value={value ?? ""}
                    id={inputId}
                    type="text"
                    className="absolute inset-0 opacity-0 bottom-0 pointer-events-none"
                    onChange={() => {}}
                    required={required}
                />
                {children}
            </div>
        </DropdownContext.Provider>
    );
}

function DropdownButton({ placeholder }) {
    const { open, setOpen, value, discribeValue, dropUp } =
        useContext(DropdownContext);

    return (
        <div
            onClick={() => setOpen(!open)}
            className={`p-[10px] m-0 font-normal text-black bg-white flex items-center justify-between border-2 w-full cursor-pointer ${
                open
                    ? dropUp
                        ? "border-red rounded-b-xl"
                        : "border-red rounded-t-xl"
                    : "border-black rounded-xl"
            }`}
        >
            <div
                className="text-nowrap overflow-hidden"
                data-testid="dropdown-display"
            >
                {discribeValue || value || (
                    <span className="text-[gray] opacity-70">
                        {placeholder}
                    </span>
                )}
            </div>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                width={15}
                height={15}
                strokeWidth={4}
                stroke="currentColor"
                className={`ml-2 ${open ? "rotate-180" : "rotate-0"}`}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                />
            </svg>
            {/* </div> */}
        </div>
    );
}

function DropdownContent({ children, className, value }) {
    const { open, dropUp } = useContext(DropdownContext);
    const { setValue } = useContext(DropdownContext);

    useEffect(() => {
        setValue(value);
    }, [value]);

    return (
        <div
            className={`absolute inset-x-0 z-20 border-x-2 bg-white overflow-hidden overflow-y-scroll [&::-webkit-scrollbar]:hidden border-red ${
                open ? "shadow-md" : "hidden"
            } ${
                dropUp
                    ? "bottom-full border-t-2 rounded-t-xl"
                    : "border-b-2 rounded-b-xl"
            } ${className}`}
        >
            {children}
        </div>
    );
}

function DropdownList({ children, className, ...props }) {
    const { open, dropUp, setOpen } = useContext(DropdownContext);

    return (
        <ul
            onClick={() => setOpen(false)}
            className={`absolute inset-x-0 z-20 overflow-y-scroll [&::-webkit-scrollbar]:hidden divide-y divide-dashed divide-red text-black border-x-2 border-red bg-white ${
                open ? "shadow-md" : "hidden"
            } ${
                dropUp
                    ? "bottom-full border-t-2 rounded-t-xl"
                    : "border-b-2 rounded-b-xl"
            } ${className}`}
            {...props}
        >
            {children}
        </ul>
    );
}

function DropdownItem({ children, value, discribeValue, ...props }) {
    const { setValue, setDiscribeValue } = useContext(DropdownContext);
    return (
        <div
            onClick={() => {
                setValue(value);
                setDiscribeValue(discribeValue);
            }}
            className="p-[10px] whitespace-nowrap text-wrap w-full hover:bg-green hover:text-white cursor-pointer"
            {...props}
        >
            {children}
        </div>
    );
}

Dropdown.Button = DropdownButton;
Dropdown.Content = DropdownContent;
Dropdown.List = DropdownList;
Dropdown.Item = DropdownItem;

export default Dropdown;
