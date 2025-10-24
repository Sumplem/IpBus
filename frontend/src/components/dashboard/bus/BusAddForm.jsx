import { useRef } from "react";
import { useBusContext } from "./BusPageProvider";
import InputFieldWrapper from "@/components/mini_components/InputFieldWrapper";
import InputField from "@/components/mini_components/InputField";
import Button from "@/components/mini_components/Button";
import { Icon } from "@iconify/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addBus } from "@/api/bus";
import { showAlert } from "@/components/mini_components/AlertDialog";
import Dropdown from "@/components/mini_components/Dropdown";

function BusAddForm() {
    const { busTypes } = useBusContext();
    const formRef = useRef(null);

    const queryClient = useQueryClient();
    const { mutate: addMutation, isPending } = useMutation({
        mutationFn: ({ plateNumber, busTypeId }) =>
            addBus(plateNumber, busTypeId),
        onSuccess: (res) => {
            queryClient.setQueryData(["buses"], (prev) => [...prev, res]);
            formRef.current?.reset();
        },
        onError: (err) => {
            showAlert(err.response?.data || "Thêm chuyến xe thất bại!");
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addMutation({
            plateNumber: e.target["plate_number"].value,
            busTypeId: e.target["bus_type_id"].value,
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
                <InputField
                    id="plate_number"
                    className="w-col-num-2"
                    labelText="Biển số xe"
                    placeholder="Nhập biển số xe"
                    required
                />
                <InputFieldWrapper
                    id="bus_type_id"
                    className="w-col-num-2"
                    labelText="Loại xe"
                    required
                >
                    <Dropdown
                        inputId="bus_type_id"
                        className="w-col-num-2"
                        required
                    >
                        <Dropdown.Button placeholder="Chọn loại xe" />
                        <Dropdown.List className="max-h-40">
                            {busTypes?.map((busType, index) => (
                                <Dropdown.Item
                                    key={`bus_type_add_${index}`}
                                    value={busType.id}
                                    discribeValue={busType.name}
                                >
                                    {busType.name}
                                </Dropdown.Item>
                            ))}
                        </Dropdown.List>
                    </Dropdown>
                </InputFieldWrapper>
            </div>
            <Button className="w-col-num-2" color={"green"} loading={isPending}>
                <div className="flex items-center justify-center">
                    <Icon icon="material-symbols:add" height="24" width="24" />
                    Thêm
                </div>
            </Button>
        </form>
    );
}

export default BusAddForm;
