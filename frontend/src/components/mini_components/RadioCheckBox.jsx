function RadioCheckBox({ id, label, className = "", onChange = null}) {
    return (
        <label
            className={`flex flex-row cursor-pointer items-center gap-1 ${className}`}
        >
            <input
                id={id}
                type="checkbox"
                className="peer hidden"
                onChange={(e) => onChange(e.target.checked)}
            />
            <span className="h-[14px] w-[14px] rounded-full border border-black flex items-center justify-center peer-checked:[&>*]:block">
                <span className="h-[8px] w-[8px] rounded-full bg-red hidden"></span>
            </span>
            {label}
        </label>
    );
}
export default RadioCheckBox;
