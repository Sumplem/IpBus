import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import InputField from "@/components/mini_components/InputField";
import { useBusContext } from "./BusPageProvider";
import DashBoardList, {
    DashBoardListItem,
} from "@/components/mini_components/DashBoardList";
import { fetchBuses, updateBusStatus } from "@/api/bus";
import { showAlert } from "@/components/mini_components/AlertDialog";
import { useEffect, useState } from "react";
import Dropdown from "@/components/mini_components/Dropdown";
import { Icon } from "@iconify/react";
import { showConfirm } from "@/components/mini_components/ConfirmDialog";

const filterBus = (buses, plateNumber, busTypeId) => {
    if (!plateNumber && !busTypeId) {
        return buses;
    }

    if (plateNumber && !busTypeId) {
        return buses.filter(
            (bus) => bus.plateNumber.search(plateNumber) !== -1
        );
    }

    if (!plateNumber && !busTypeId) {
        return buses.filter((bus) => bus.type.id === busTypeId);
    }

    return buses.filter(
        (bus) =>
            (bus.type.id === busTypeId) &
            (bus.plateNumber.search(plateNumber) !== -1)
    );
};

function BusList() {
    const { busTypes, focusBus, setFocusBus } = useBusContext();

    const queryClient = useQueryClient();
    const { data = [], isLoading } = useQuery({
        queryKey: ["buses"],
        queryFn: fetchBuses,
    });

    const [plateNumber, setPlateNumber] = useState("");
    const [busTypeId, setBusTypeId] = useState(null);
    const filterData = filterBus(data, plateNumber, busTypeId);

    const { mutate: lockMutate } = useMutation({
        mutationFn: ({ busId, isActive }) => updateBusStatus(busId, isActive),
        onSuccess: (res) => {
            const index = data?.findIndex((e) => e.id == res.id);
            data?.splice(index, 1, res);
            queryClient.setQueryData(["buses"], data);
        },
        onError: (err) => {
            showAlert(err.request?.data || "Thay đổi trạng thái thất bại");
        },
    });

    useEffect(() => {
        if (!focusBus && data.length) {
            setFocusBus(data[0]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data]);

    const handleLock = async (busId, isActive) => {
        if (
            await showConfirm(
                !isActive ? "Bạn muốn khóa xe này?" : "Bạn muốn mở khóa xe này?"
            )
        )
            lockMutate({ busId, isActive });
    };

    return (
        <div className="w-full h-full flex flex-col gap-[10px]">
            <div className="text-center font-bold text-lg">
                Danh sách chuyến xe
            </div>
            <div className="flex flex-row gap-gutter">
                <InputField
                    id="plate_num_search"
                    className="w-col-num-2"
                    placeholder="Biển số xe"
                    onChange={(e) => {
                        setPlateNumber(e.target.value);
                    }}
                />
                <div className="w-col-num-2">
                    <Dropdown
                        className="w-col-num-2"
                        onValueChange={(value) => {
                            setBusTypeId(value);
                        }}
                    >
                        <Dropdown.Button placeholder="Loại xe" />
                        <Dropdown.List>
                            <Dropdown.Item value={null}>Tất cả</Dropdown.Item>
                            {busTypes?.map((busType, index) => (
                                <Dropdown.Item
                                    key={index}
                                    value={busType.id}
                                    discribeValue={busType.name}
                                >
                                    {busType.name}
                                </Dropdown.Item>
                            ))}
                        </Dropdown.List>
                    </Dropdown>
                </div>
            </div>
            <div className="w-full h-full border-2 border-black rounded-2xl overflow-hidden">
                <DashBoardList loading={isLoading}>
                    {filterData?.map((bus) => (
                        <DashBoardListItem
                            key={`bus_${bus.id}`}
                            onClick={() => {
                                setFocusBus(bus);
                            }}
                            sellected={bus.id == focusBus?.id}
                            customButtons={[
                                <div
                                    key="custom_1"
                                    className={`p-[10px] w-full h-full flex justify-center items-center  ${
                                        !bus.isActive
                                            ? "hover:bg-green"
                                            : "hover:bg-red"
                                    }`}
                                    onClick={() =>
                                        handleLock(bus.id, !bus.isActive)
                                    }
                                >
                                    <Icon
                                        icon={
                                            !bus.isActive
                                                ? "nrk:unlock-active"
                                                : "nrk:lock-active"
                                        }
                                        width="24"
                                        height="24"
                                    />
                                </div>,
                            ]}
                        >
                            <div className="flex flex-row w-full gap-4 justify-between">
                                <div>{bus.plateNumber}</div>
                                <div className="flex flex-wrap gap-4">
                                    <div>{bus.type.name}</div>
                                    <div>{bus.type.capacity} chỗ</div>
                                </div>
                            </div>
                        </DashBoardListItem>
                    ))}
                </DashBoardList>
            </div>
        </div>
    );
}

export default BusList;
