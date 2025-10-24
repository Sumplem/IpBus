import { useSearchParams } from "react-router-dom";

function PageNavigator({
    currentPage = 0,
    totalPage = 1,
    // maxLength = 5
}) {
    const [params, setParams] = useSearchParams();
    const amout = 0;

    //TODO
    // if (totalPage > maxLength) {

    // }

    const handleClick = (index) => {
        const newParams = new URLSearchParams(params);
        newParams.set("page", index);
        setParams(newParams);
    };

    return (
        <div className="w-full flex flex-row gap-2 items-center justify-center">
            <div
                className={`flex justify-center items-center p-2 h-4 rounded-full bg-white border-black text-black border hover:bg-green hover:text-white hover:border-green  ${
                    currentPage == 0
                        ? "pointer-events-none opacity-60"
                        : "cursor-pointer"
                }`}
                onClick={() => {
                    handleClick(currentPage - 1);
                }}
            >
                {"<"}
            </div>
            {Array.from({ length: totalPage }, (_, k) => k + amout).map(
                (value, index) => (
                    <div
                        key={`page_nav_${index}`}
                        className={`flex justify-center items-center p-2 h-4 rounded-full  border hover:bg-green hover:text-white hover:border-green  ${
                            currentPage == value
                                ? "bg-green text-white border-green pointer-events-none"
                                : "bg-white border-black cursor-pointer"
                        }`}
                        onClick={() => {
                            handleClick(value);
                        }}
                    >
                        {value}
                    </div>
                )
            )}
            <div
                className={`flex justify-center items-center p-2 h-4 rounded-full bg-white border-black text-black border hover:bg-green hover:text-white hover:border-green  ${
                    currentPage == totalPage - 1
                        ? "pointer-events-none opacity-60"
                        : "cursor-pointer"
                }`}
                onClick={() => {
                    handleClick(currentPage + 1);
                }}
            >
                {">"}
            </div>
        </div>
    );
}
export default PageNavigator;
