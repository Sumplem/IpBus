import InputFieldWrapper from "../../mini_components/InputFieldWrapper";
import Button from "../../mini_components/Button";
import { useRef } from "react";
import InputField from "../../mini_components/InputField";
import { showAlert } from "../../mini_components/AlertDialog";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useBusRouteContext } from "./BusRoutePageProvider";
import { addBusRoute } from "../../../api/busRoute";
import Dropdown from "@/components/mini_components/Dropdown";

function BusRouteAddForm() {
    const queryClient = useQueryClient();
    const { mutate: addMutation, isPending } = useMutation({
        mutationFn: ({ travelTime, price, startLocationId, endLocationId }) =>
            addBusRoute(travelTime, price, startLocationId, endLocationId),
        onSuccess: (res) => {
            queryClient.setQueryData(["busRoutes"], (prev) => [...prev, res]);
            formRef.current?.reset();
        },
        onError: (err) => {
            showAlert(err.response?.data || "Thêm chuyến xe thất bại!");
        },
    });

    const formRef = useRef(null);
    const { mainLocations } = useBusRouteContext();

    const handleSubmit = (e) => {
        e.preventDefault();
        addMutation({
            travelTime: `PT${e.target["hour"].value}H${e.target["minute"].value}M`,
            price: e.target["price"].value,
            startLocationId: e.target["start_loc"].value,
            endLocationId: e.target["end_loc"].value,
        });
    };

    return (
        <form
            ref={formRef}
            className="w-full flex flex-col gap-[10px] items-center"
            onSubmit={handleSubmit}
        >
            <div className="text-center font-bold text-lg">Thêm chuyến xe</div>
            <div className="flex flex-row gap-gutter">
                <InputFieldWrapper
                    id="start_loc"
                    className="w-col-num-2"
                    labelText="Điểm đón"
                    required
                >
                    <Dropdown inputId="start_loc" required={true}>
                        <Dropdown.Button placeholder="Chọn điểm đón" />
                        <Dropdown.List className="max-h-40">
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
                </InputFieldWrapper>
                <InputFieldWrapper
                    id="end_loc"
                    className="w-col-num-2"
                    labelText="Điểm đưa"
                    required
                >
                    <Dropdown inputId="end_loc" required>
                        <Dropdown.Button placeholder="Chọn điểm đưa" />
                        <Dropdown.List className="max-h-40">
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
                </InputFieldWrapper>
            </div>
            <InputField
                id="price"
                className="w-full"
                labelText="Giá tiền"
                placeholder="Nhập giá tiền"
                required
            />
            <InputFieldWrapper
                className="w-full"
                labelText={"Thời gian di chuyển"}
                required
            >
                <div className="flex flex-row gap-gutter">
                    <InputField
                        id="hour"
                        placeholder="Giờ"
                        className="w-col-num-2"
                        postfix="H"
                        required
                    />
                    <InputField
                        id="minute"
                        placeholder="Phút"
                        className="w-col-num-2"
                        postfix="m"
                        required
                    />
                </div>
            </InputFieldWrapper>
            <Button className="w-col-num-2" color={"green"} loading={isPending}>
                <div className="flex items-center justify-center">
                    <Icon icon="material-symbols:add" height="24" width="24" />
                    Thêm
                </div>
            </Button>
        </form>
    );
}

export default BusRouteAddForm;
