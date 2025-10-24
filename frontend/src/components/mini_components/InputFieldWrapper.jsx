function InputFieldWrapper({
    id,
    required = false,
    labelText,
    className,
    ...probs
}) {
    return (
        <div className={`flex flex-col ${className}`}>
            <label htmlFor={id} className="mb-2">
                {labelText}
                {required && <span className="text-red">*</span>}
            </label>
            {probs.children}
        </div>
    );
}
export default InputFieldWrapper;
