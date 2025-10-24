import { Icon } from "@iconify/react";

function LoadingAndErrorPageHandler({
    isLoading,
    isError,
    errorMessage,
    children,
    iconSize = 50,
}) {
    if (isLoading)
        return (
            <div
                className="flex flex-grow justify-center items-center"
                data-testid="loading-icon"
            >
                <Icon icon="codex:loader" width={iconSize} height={iconSize} />
            </div>
        );

    if (isError)
        return (
            <div className="w-full h-full flex justify-center items-center text-red text-xl">
                {errorMessage ?? "Có lỗi xảy ra"}
            </div>
        );

    return children;
}

export default LoadingAndErrorPageHandler;
