import { useEffect, useRef, useState } from "react";

import CollapseBox from "../../mini_components/CollapseBox";
import InputField from "../../mini_components/InputField";
import Button from "../../mini_components/Button";
import { Icon } from "@iconify/react/dist/iconify.js";
import DashBoardList, {
    DashBoardListItem,
} from "../../mini_components/DashBoardList";
import { showAlert } from "../../mini_components/AlertDialog";
import { useBusRouteContext } from "./BusRoutePageProvider";
import { useMutation } from "@tanstack/react-query";
import {
    addDetailToSchedule,
    changeDetailDaysInWeek,
    deleteDetailFromSchedule,
} from "../../../api/busRoute";

const createUpdatedBusRoute = (oldBusRoute, newSchedule, scheduleId) => {
    const updatedSchedules = oldBusRoute.schedules.map((schedule) => {
        if (schedule.id === scheduleId) {
            return newSchedule;
        }
        return schedule;
    });

    return {
        ...oldBusRoute,
        schedules: updatedSchedules,
    };
};

const dayStyle = (dayInt, index) => {
    if (!(dayInt & (1 << index))) {
        return "bg-white text-black rounded-lg";
    }
    return `bg-green text-white ${
        (dayInt << 1) & (1 << index) ? "" : "rounded-l-lg"
    } ${(dayInt >> 1) & (1 << index) ? "" : "rounded-r-lg"}`;
};

function BusRouteScheduleDetail({ schedule }) {
    const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
    const [dayInt, setDayInt] = useState(schedule.daysInWeek);

    const { focusBusRoute, setFocusBusRoute } = useBusRouteContext();
    const formRef = useRef(null);

    useEffect(() => {
        setDayInt(schedule.daysInWeek);
    }, [schedule]);

    const { mutate: addMutate, isPending: isAdding } = useMutation({
        mutationFn: ({ scheduleId, departureTime, tripNumber }) =>
            addDetailToSchedule(scheduleId, departureTime, tripNumber),
        onSuccess: (res) => {
            setFocusBusRoute(
                createUpdatedBusRoute(focusBusRoute, res, schedule.id)
            );
            formRef.current?.reset();
        },
        onError: (err) => {
            showAlert(err.response?.data || "Thêm lịch trình thất bại!");
        },
    });

    const { mutate: deleteMutate } = useMutation({
        mutationFn: ({ scheduleId, detailId }) =>
            deleteDetailFromSchedule(scheduleId, detailId),
        onSuccess: (res) => {
            setFocusBusRoute(
                createUpdatedBusRoute(focusBusRoute, res, schedule.id)
            );
        },
        onError: (err) => {
            showAlert(err.response?.data || "Xóa lịch trình thất bại!");
        },
    });

    const { mutate: changeMutate, isPending: isLoading } = useMutation({
        mutationFn: ({ scheduleId, daysInWeek }) =>
            changeDetailDaysInWeek(scheduleId, daysInWeek),
        onSuccess: (res) => {
            setFocusBusRoute(
                createUpdatedBusRoute(focusBusRoute, res, schedule.id)
            );
        },
        onError: (err) => {
            showAlert(err.response?.data || "Lưu ngày thất bại!");
        },
    });

    const handleAddDetail = (e) => {
        e.preventDefault();
        addMutate({
            scheduleId: schedule.id,
            departureTime: e.target.time.value,
            tripNumber: e.target.trip_num.value,
        });
    };

    const handleDeleteDetail = (detailId) => {
        deleteMutate({
            scheduleId: schedule.id,
            detailId,
        });
    };

    const handleSaveDayInt = () => {
        changeMutate({
            scheduleId: schedule.id,
            daysInWeek: dayInt,
        });
    };

    if (!schedule) return null;

    return (
        <div className="flex flex-col h-full w-full min-h-0">
            <div className="flex flex-row w-full p-[10px] gap-1 justify-between border-b border-black">
                <div
                    className={`flex flex-row w-full ${
                        isLoading ? "pointer-events-none" : ""
                    }`}
                >
                    {days.map((day, index) => (
                        <div
                            key={`day_${index}`}
                            className={`px-2 w-full text-center flex justify-center items-center hover:bg-black hover:text-white cursor-pointer ${dayStyle(
                                dayInt,
                                index
                            )}`}
                            onClick={() => {
                                setDayInt((dayInt) => dayInt ^ (1 << index));
                            }}
                        >
                            {day}
                        </div>
                    ))}
                </div>
                <Button
                    color="green"
                    className={`py-0 rounded-lg ${
                        (schedule.daysInWeek === dayInt) | isLoading
                            ? "border-white pointer-events-none"
                            : ""
                    }`}
                    onClick={handleSaveDayInt}
                    loading={isLoading}
                    loadingSize={"20"}
                >
                    <Icon icon="lucide:save" width="20" height="20" />
                </Button>
            </div>
            <div className="border-b-2 p-[10px]">
                <CollapseBox buttonText="Thêm lịch trình">
                    <form
                        className="flex flex-row items-end justify-between gap-[10px]"
                        onSubmit={handleAddDetail}
                    >
                        <InputField
                            type="time"
                            id="time"
                            className="w-col-num-2"
                            placeholder="Nhập thời gian"
                            labelText="Thời gian bắt đầu"
                            required
                        />
                        <InputField
                            id="trip_num"
                            className="w-col-num-2"
                            placeholder="Nhập số chuyến"
                            labelText="Số chuyến"
                            pattern="[0-9]+"
                            required
                        />

                        <Button color={"green"} loading={isAdding}>
                            <div className="flex items-center justify-center">
                                <Icon
                                    icon="material-symbols:add"
                                    height="24"
                                    width="24"
                                />
                                Thêm
                            </div>
                        </Button>
                    </form>
                </CollapseBox>
            </div>
            <DashBoardList>
                {[...(schedule.scheduleDetails || [])]
                    ?.sort((a, b) =>
                        a.departureTime.localeCompare(b.departureTime)
                    )
                    .map((detail, index) => (
                        <DashBoardListItem
                            key={`detail_${index}`}
                            onDelete={() => {
                                handleDeleteDetail(detail.id);
                            }}
                        >
                            <div className="flex flex-row gap-4">
                                <div>{detail.departureTime}</div>
                                <div>{detail.tripNumber} chuyến</div>
                            </div>
                        </DashBoardListItem>
                    ))}
            </DashBoardList>
        </div>
    );
}

export default BusRouteScheduleDetail;
