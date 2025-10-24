import { Icon } from "@iconify/react/dist/iconify.js";

function DashBoardList({
    children,
    className = "",
    loading = false,
    loadingSize = 40,
    ...props
}) {
    return (
        <div
            className={`flex flex-col w-full h-full divide-y divide-dashed overflow-y-scroll hide-scroll-bar [&::-webkit-scrollbar]:hidden ${className}`}
            {...props}
        >
            {loading ? (
                <div className="w-full h-full flex justify-center content-center">
                    <Icon
                        icon="codex:loader"
                        width={loadingSize}
                        height={loadingSize}
                    />
                </div>
            ) : (
                children
            )}
        </div>
    );
}

export function DashBoardListItem({
    children,
    className = "",
    sellected = false,
    onClick,
    onDelete,
    customButtons,
    ...props
}) {
    return (
        <div
            className={`flex flex-row w-full justify-center items-center hover:bg-black hover:text-white cursor-pointer ${className} ${
                sellected ? "bg-green text-white" : ""
            }`}
            {...props}
        >
            <div
                className="p-[10px] hover:bg-black w-full h-full"
                onClick={onClick}
            >
                {children}
            </div>
            <div className="flex flex-wrap h-full">
                {onDelete && (
                    <div
                        className="p-[10px] hover:bg-red h-full w-full flex justify-center items-center"
                        onClick={onDelete}
                    >
                        <Icon icon="mdi:trash-outline" width="24" height="24" />
                    </div>
                )}
                {customButtons}
            </div>
        </div>
    );
}

export default DashBoardList;
