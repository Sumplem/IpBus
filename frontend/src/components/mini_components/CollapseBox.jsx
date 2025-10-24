import { useState } from "react";

function CollapseBox({ className, children, buttonText, open = false }) {
    const [isOpen, setIsOpen] = useState(open);
    return (
        <div className={`flex flex-col w-full flex-grow ${className}`}>
            <div className="flex justify-end">
                <button
                    className="flex flex-row flex-grow gap-1 items-center justify-end"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div
                        className={`w-5 h-5 flex items-center justify-center text-white transition-transform duration-300 
                                ${
                                    isOpen
                                        ? "rotate-45 rounded-2xl bg-red"
                                        : "bg-green"
                                }`}
                    >
                        +
                    </div>
                    <div
                        className="text-black overflow-hidden transition-all duration-300 flex flex-1 text-nowrap"
                        style={{
                            maxWidth: isOpen ? "0px" : "1000px",
                        }}
                    >
                        {buttonText}
                    </div>
                </button>
            </div>
            <div
                className={`w-full transition-all duration-300 min-w-0 ${
                    isOpen ? "" : "overflow-hidden"
                }`}
                style={{
                    maxHeight: isOpen ? "1000px" : "0px",
                }}
            >
                {children}
            </div>
        </div>
    );
}
export default CollapseBox;
