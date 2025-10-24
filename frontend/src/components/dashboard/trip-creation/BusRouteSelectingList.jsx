import { useState } from "react";
import DashBoardList, {
    DashBoardListItem,
} from "../../mini_components/DashBoardList";
import Calendar from "@/components/mini_components/Calendar";
import { format } from "date-fns";
import { useTripCreationContext } from "./TripCreationPageProvider";
import { Icon } from "@iconify/react";
import Button from "@/components/mini_components/Button";
import { showAlert } from "@/components/mini_components/AlertDialog";
import { useMutation } from "@tanstack/react-query";
import { planningTrip } from "@/api/trip";
import Dropdown from "@/components/mini_components/Dropdown";

function BusRouteSelectingList() {
    const { isLoading, busRoutes, setBusRoutes, setPlandedTrips } =
        useTripCreationContext();
    const [numSelected, setNumSelected] = useState(0);
    const [date, setDate] = useState(null);
    const isSelectAll = numSelected === busRoutes?.length;

    const { mutate: planMutate, isPending } = useMutation({
        mutationFn: ({ routeIds, startDate, endDate }) =>
            planningTrip(routeIds, startDate, endDate),
        onSuccess: (res) => {
            setPlandedTrips(res);
        },
        onError: (err) => {
            showAlert(err.response?.data ?? "Có lỗi xảy ra!");
        },
    });

    const handleSelect = (busRoute) => {
        if (!busRoute.selected) {
            setNumSelected((prev) => prev + 1);
        } else {
            setNumSelected((prev) => prev - 1);
        }
        setBusRoutes((prev) =>
            prev.map((e) => {
                if (e.id !== busRoute.id) {
                    return e;
                }
                return { ...e, selected: !e.selected };
            })
        );
    };

    const handleSelectAll = (isSelectAll) => {
        if (isSelectAll) {
            setNumSelected(busRoutes.length);
        } else {
            setNumSelected(0);
        }
        setBusRoutes((prev) =>
            prev.map((e) => ({ ...e, selected: isSelectAll }))
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (numSelected <= 0) {
            showAlert("Hãy chọn chuyến xe");
            return;
        }

        planMutate({
            routeIds: busRoutes.filter((e) => e.selected).map((e) => e.id),
            startDate: format(date.from, "yyyy-MM-dd"),
            endDate: format(date.to, "yyyy-MM-dd"),
        });
    };

    return (
        <form
            className="w-full h-full flex flex-col gap-[10px] items-center"
            onSubmit={handleSubmit}
        >
            <div className="text-center font-bold text-lg">
                Danh sách chuyến xe
            </div>
            <div className="w-full flex flex-row gap-gutter justify-between">
                <Dropdown className="w-col-num-3" name="date" required>
                    <Dropdown.Button placeholder="Chọn ngày">
                        Chọn ngày
                    </Dropdown.Button>
                    <Dropdown.Content
                        value={
                            date &&
                            `${format(date.from, "dd/MM/yyyy")} - ${format(
                                date.to,
                                "dd/MM/yyyy"
                            )}`
                        }
                    >
                        <Calendar
                            onChange={(e) => {
                                setDate(e);
                            }}
                        />
                    </Dropdown.Content>
                </Dropdown>
                <div
                    className="hover:text-green cursor-pointer"
                    onClick={() => handleSelectAll(!isSelectAll)}
                >
                    {isSelectAll ? (
                        <Icon
                            icon="fluent:select-all-on-20-regular"
                            width="40"
                            height="40"
                        />
                    ) : (
                        <Icon
                            icon="fluent:select-all-off-20-regular"
                            width="40"
                            height="40"
                        />
                    )}
                </div>
            </div>
            <div className="w-full h-full border-2 border-black rounded-2xl overflow-hidden">
                <DashBoardList loading={isLoading}>
                    {busRoutes?.map((busRoute) => (
                        <DashBoardListItem
                            key={`bus_route_select_${busRoute.id}`}
                            onClick={() => {
                                handleSelect(busRoute);
                            }}
                            sellected={busRoute.selected}
                        >{`${busRoute.startLocation.name} → ${busRoute.endLocation.name}`}</DashBoardListItem>
                    ))}
                </DashBoardList>
            </div>
            <div className="min-w-0">
                <Button type="submit" color="green" loading={isPending}>
                    Tạo các chuyến xe
                </Button>
            </div>
        </form>
    );
}

export default BusRouteSelectingList;
