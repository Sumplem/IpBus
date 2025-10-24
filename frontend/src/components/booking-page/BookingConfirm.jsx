import { confirm } from "@/api/booking";
import { Icon } from "@iconify/react";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";

function BookingConfirm() {
    const { mutate, isPending, isError } = useMutation({
        mutationFn: () => confirm(window.location.search),
    });

    useEffect(() => {
        mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (isPending)
        return (
            <div className="flex flex-grow justify-center items-center">
                <Icon icon="codex:loader" width={50} height={50} />
            </div>
        );

    if (isError)
        return (
            <div className="w-full h-full flex justify-center items-center text-2xl text-red">
                Thanh toán thất bại
            </div>
        );

    return (
        <div className="flex flex-grow justify-center items-center text-2xl text-green">
            Thanh toán thành công
        </div>
    );
}

export default BookingConfirm;
