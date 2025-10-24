import { Icon } from "@iconify/react/dist/iconify.js";

function Button({
    type,
    onClick,
    children,
    className = "",
    color = "black" | "green" | "brown" | "red",
    loading = false,
    loadingSize = 24,
    ...props
}) {
    const colorVariants = {
        black: "text-black border-black hover:bg-black",
        green: "text-green border-green hover:bg-green",
        brown: "text-brown border-brown hover:bg-brown",
        red: "text-red border-red hover:bg-red",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`relative flex justify-center items-center rounded-xl border-2 p-[10px] hover:text-white ${
                colorVariants[color]
            } ${className} ${loading ? "pointer-events-none" : ""}`}
            {...props}
        >
            <div className={`${loading || "opacity-0"} absolute`}>
                <Icon
                    icon="codex:loader"
                    width={loadingSize}
                    height={loadingSize}
                />
            </div>
            <div className={`${!loading || "opacity-0"}`}>{children}</div>
        </button>
    );
}

export default Button;
