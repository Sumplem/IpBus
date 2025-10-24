import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteBusRoute, fetchBusRoutes } from "../../../api/busRoute";
import { showConfirm } from "../../mini_components/ConfirmDialog";
import { showAlert } from "../../mini_components/AlertDialog";
import DashBoardList, {
    DashBoardListItem,
} from "../../mini_components/DashBoardList";
import { useBusRouteContext } from "./BusRoutePageProvider";
import Dropdown from "@/components/mini_components/Dropdown";

const filterBusRoute = (busRoutes, startId, endId) => {
    if (startId == null && endId == null) {
        return busRoutes;
    }

    if (startId != null && endId != null) {
        return busRoutes.filter(
            (data) =>
                data.startLocation.id === startId &&
                data.endLocation.id === endId
        );
    }

    if (startId != null) {
        return busRoutes.filter((data) => data.startLocation.id === startId);
    }

    return busRoutes.filter((data) => data.endLocation.id === endId);
};

function BusRouteList() {
    const queryClient = useQueryClient();

    const { data = [], isLoading } = useQuery({
        queryKey: ["busRoutes"],
        queryFn: fetchBusRoutes,
    });

    const { mainLocations, focusBusRoute, setFocusBusRoute } =
        useBusRouteContext();
    const [startLocation, setStartLocation] = useState(null);
    const [endLocation, setEndLocation] = useState(null);
    const busRoutes = filterBusRoute(data, startLocation, endLocation);

    const deleteMutation = useMutation({
        mutationFn: deleteBusRoute,
        onSuccess: (res) => {
            const newData = data.filter((ele) => ele.id !== res.id);
            queryClient.setQueryData(["busRoutes"], newData);
        },
        onError: (err) => {
            showAlert(err.response?.data ?? "Xóa tuyến xe thất bại");
        },
    });

    const handleDelete = async (id) => {
        if (!id) return;
        if (!(await showConfirm("Bạn có chắc chắn muốn xóa tuyến xe này?")))
            return;
        deleteMutation.mutate(id);
    };

    useEffect(() => {
        if (!focusBusRoute && data.length) {
            setFocusBusRoute(data[0]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data]);

    return (
        <div className="w-full h-full flex flex-col gap-[10px]">
            <div className="text-center font-bold text-lg">
                Danh sách chuyến xe
            </div>
            <div className="flex flex-row gap-gutter">
                <Dropdown
                    className="w-col-num-2"
                    onValueChange={(value) => {
                        setStartLocation(value);
                    }}
                >
                    <Dropdown.Button placeholder="Điểm đón" />
                    <Dropdown.List>
                        <Dropdown.Item value={null}>Tất cả</Dropdown.Item>
                        {mainLocations?.map((mainLocation, index) => (
                            <Dropdown.Item
                                key={index}
                                value={mainLocation.id}
                                discribeValue={mainLocation.name}
                            >
                                {mainLocation.name}
                            </Dropdown.Item>
                        ))}
                    </Dropdown.List>
                </Dropdown>
                <Dropdown
                    className="w-col-num-2"
                    onValueChange={(value) => {
                        setEndLocation(value);
                    }}
                >
                    <Dropdown.Button placeholder="Điểm đưa" />
                    <Dropdown.List>
                        <Dropdown.Item value={null}>Tất cả</Dropdown.Item>
                        {mainLocations?.map((mainLocation, index) => (
                            <Dropdown.Item
                                key={index}
                                value={mainLocation.id}
                                discribeValue={mainLocation.name}
                            >
                                {mainLocation.name}
                            </Dropdown.Item>
                        ))}
                    </Dropdown.List>
                </Dropdown>
            </div>
            <div className="w-full h-full border-2 border-black rounded-2xl overflow-hidden">
                <DashBoardList loading={isLoading}>
                    {busRoutes?.map((busRoute) => (
                        <DashBoardListItem
                            key={`bus_route_${busRoute.id}`}
                            onClick={() => {
                                setFocusBusRoute(busRoute);
                            }}
                            onDelete={() => handleDelete(busRoute.id)}
                            sellected={busRoute.id == focusBusRoute?.id}
                        >{`${busRoute.startLocation.name} → ${busRoute.endLocation.name}`}</DashBoardListItem>
                    ))}
                </DashBoardList>
            </div>
        </div>
    );
}

export default BusRouteList;
