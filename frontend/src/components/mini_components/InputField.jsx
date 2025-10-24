import { forwardRef } from "react";

const InputField = forwardRef(
    (
        {
            id,
            type,
            placeholder,
            required = false,
            disabled = false,
            labelText,
            pattern,
            title,
            className = "",
            postfix = "",
            ...probs
        },
        ref
    ) => {
        return (
            <div className={`flex flex-col w-full ${className}`}>
                {labelText && (
                    <label htmlFor={id} className="mb-2">
                        {labelText}
                        {required && <span className="text-red">*</span>}
                    </label>
                )}
                <div className="flex flex-row w-full justify-center items-center">
                    <input
                        ref={ref}
                        type={type || "text"}
                        id={id}
                        name={id}
                        placeholder={placeholder}
                        className="p-[10px] rounded-xl border-2 bg-white w-full"
                        pattern={pattern}
                        title={title}
                        required={required}
                        disabled={disabled}
                        {...probs}
                    />
                    <div>{postfix}</div>
                </div>
            </div>
        );
    }
);

InputField.displayName = "InputField";

export default InputField;
