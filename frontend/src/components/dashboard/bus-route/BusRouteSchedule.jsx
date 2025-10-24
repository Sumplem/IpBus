import { useEffect, useRef, useState } from "react";

import CollapseBox from "../../mini_components/CollapseBox";
import InputField from "../../mini_components/InputField";
import Button from "../../mini_components/Button";
import { Icon } from "@iconify/react/dist/iconify.js";
import DashBoardList, {
    DashBoardListItem,
} from "../../mini_components/DashBoardList";
import { showAlert } from "../../mini_components/AlertDialog";
import BusRouteScheduleDetail from "./BusRouteScheduleDetails";
import { useBusRouteContext } from "./BusRoutePageProvider";
import { useMutation } from "@tanstack/react-query";
import {
    addScheduleToBusRoute,
    deleteScheduleFromBusRoute,
} from "../../../api/busRoute";

function BusRouteSchedule() {
    const [selectedSchedule, setSelectedSchedule] = useState(null);

    const { focusBusRoute, setFocusBusRoute } = useBusRouteContext();
    const formRef = useRef(null);

    const { mutate: addMutate, isPending: isLoading } = useMutation({
        mutationFn: ({ busRouteId, name }) =>
            addScheduleToBusRoute(busRouteId, name),
        onSuccess: (res) => {
            setFocusBusRoute(res);
            formRef.current?.reset();
        },
        onError: (err) => {
            showAlert(err.response?.data || "Thêm lịch thất bại!");
        },
    });

    const { mutate: deleteMutate } = useMutation({
        mutationFn: ({ busRouteId, scheduleId }) =>
            deleteScheduleFromBusRoute(busRouteId, scheduleId),
        onSuccess: (res) => {
            setFocusBusRoute(res);
        },
        onError: (err) => {
            showAlert(err.response?.data || "Xóa lịch thất bại!");
        },
    });

    useEffect(() => {
        if (!focusBusRoute) return;
        let data = null;
        if (selectedSchedule) {
            data = focusBusRoute?.schedules?.find(
                (schedule) => schedule.id == selectedSchedule.id
            );
        }
        if (!data) {
            data = focusBusRoute.schedules ? focusBusRoute.schedules[0] : null;
        }
        setSelectedSchedule(data);
    }, [focusBusRoute, selectedSchedule]);

    const handleAddSchedule = (e) => {
        e.preventDefault();
        addMutate({
            busRouteId: focusBusRoute.id,
            name: e.target.schedule_name.value,
        });
    };

    const handleDeleteSchedule = (scheduleId) => {
        if (!scheduleId) return;
        deleteMutate({
            busRouteId: focusBusRoute.id,
            scheduleId,
        });
    };

    return (
        <div className="flex flex-row w-full h-full">
            <div className="w-col-num-5 h-full border-r-2">
                {selectedSchedule ? (
                    <BusRouteScheduleDetail schedule={selectedSchedule} />
                ) : (
                    ""
                )}
            </div>
            <div className="flex flex-col flex-1 min-h-0 divide-y-2">
                <CollapseBox buttonText="Thêm lịch" className="p-[10px]">
                    <form
                        ref={formRef}
                        className="flex flex-col justify-center items-center gap-[10px]"
                        onSubmit={handleAddSchedule}
                    >
                        <InputField
                            id="schedule_name"
                            className="w-full"
                            placeholder="Nhập tên"
                            labelText="Tên"
                            disabled={isLoading}
                        />
                        <Button color={"green"} loading={isLoading}>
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
                <DashBoardList>
                    {focusBusRoute?.schedules?.map((schedule) => (
                        <DashBoardListItem
                            key={`schedule_${schedule.id}`}
                            onClick={() => {
                                setSelectedSchedule(schedule);
                            }}
                            onDelete={() => {
                                handleDeleteSchedule(schedule.id);
                            }}
                            sellected={selectedSchedule?.id == schedule.id}
                        >
                            {schedule.name}
                        </DashBoardListItem>
                    ))}
                </DashBoardList>
            </div>
        </div>
    );
}

export default BusRouteSchedule;
