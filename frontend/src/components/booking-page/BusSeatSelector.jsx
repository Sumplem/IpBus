import { Icon } from "@iconify/react";
import { useBookingDetailContext } from "./BookingDetail";
import { useState } from "react";

const seatPattern = [[6], [5], [6]];
function BusSeatSelector({ price = 0 }) {
    let count = 0;
    const { busSeats, setBusSeats } = useBookingDetailContext();
    const [selectedCount, setSelectedCount] = useState(0);

    const handleClick = (seatId) => {
        if (seatId == null) return;
        let count = 0;
        const newSeats = busSeats.map((seat) => {
            count += seat.isSelected ? 1 : 0;
            if (seat.id !== seatId) return seat;
            if (seat.isSelected) {
                count -= 1;
            } else {
                count += 1;
            }
            return { ...seat, isSelected: !seat.isSelected };
        });
        setSelectedCount(count);
        setBusSeats(newSeats);
    };

    if (!busSeats) return null;

    return (
        <div className="flex flex-col w-full [&>*]:p-[10px] border-black border-2 rounded-xl bg-white">
            <div className="flex flex-row w-full justify-between gap-4 border-b-2 border-black border-dashed">
                <div className="flex flex-col w-full items-center">
                    <div>Tầng dưới</div>
                    <div className="w-full flex flex-row justify-between">
                        {seatPattern.map((value, index) => {
                            return (
                                <div
                                    key={`seat_low_col_${index}`}
                                    className="flex flex-col justify-end gap-1"
                                >
                                    {Array.from({ length: value }, () => {
                                        const seat = busSeats[count];
                                        count++;
                                        if (!seat) return null;
                                        return (
                                            <Seat
                                                key={`seat_${seat.id}`}
                                                seat={seat}
                                                onClick={() =>
                                                    handleClick(seat.id)
                                                }
                                            />
                                        );
                                    })}
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="flex flex-col w-full items-center">
                    <div>Tầng trên</div>
                    <div className="w-full flex flex-row justify-between">
                        {seatPattern.map((value, index) => {
                            return (
                                <div
                                    key={`seat_low_col_${index}`}
                                    className="flex flex-col justify-end gap-1"
                                >
                                    {Array.from({ length: value }, () => {
                                        const seat = busSeats[count];
                                        count++;
                                        if (!seat) return null;
                                        return (
                                            <Seat
                                                key={`seat_${seat.id}`}
                                                seat={seat}
                                                onClick={() =>
                                                    handleClick(seat.id)
                                                }
                                            />
                                        );
                                    })}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
            <div className="flex flex-row w-full justify-between items-center">
                <div className="flex flex-col w-full pointer-events-none gap-2">
                    <div className="flex flex-row items-center gap-2">
                        <Seat seat={{ isAvailable: true }} />
                        <div>Đang bán</div>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                        <Seat seat={{ isAvailable: false }} />
                        <div>Đã bán</div>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                        <Seat seat={{ isAvailable: true, isSelected: true }} />
                        <div>Đã chọn</div>
                    </div>
                </div>
                <div className="h-full text-red text-xl">
                    {selectedCount * price}đ
                </div>
            </div>
        </div>
    );
}

function Seat({ seat, onClick }) {
    return (
        <div
            className={`flex flex-col items-center p-1 rounded-md hover:border-green text-black border border-white cursor-pointer ${
                seat?.isAvailable ? "" : "opacity-60 pointer-events-none"
            } ${seat?.isSelected ? "bg-green text-white" : ""}`}
            onClick={onClick}
        >
            <Icon icon="ph:seat" width={24} height={24} />
            <div>{seat?.name}</div>
        </div>
    );
}

export default BusSeatSelector;
