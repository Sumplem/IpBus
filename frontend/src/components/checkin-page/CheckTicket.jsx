import { checkInTicket } from "@/api/ticket";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Scanner } from "@yudiel/react-qr-scanner";
import { useParams } from "react-router-dom";
import { showAlert } from "../mini_components/AlertDialog";
import InputField from "../mini_components/InputField";
import Button from "../mini_components/Button";
import { useRef } from "react";

function CheckTicket() {
    const { id } = useParams();

    const queryClient = useQueryClient();
    const formRef = useRef(null);

    const { mutate, isPending } = useMutation({
        mutationFn: (code) => checkInTicket(id, code),
        onSuccess: (res) => {
            queryClient.setQueryData(["customers"], (prev) => {
                const index = prev.findIndex((e) => e.id === res.id);
                if (index === -1) return prev;
                const newData = [...prev];
                newData.splice(index, 1, res);
                return newData;
            });
            formRef.current?.reset();
        },
        onError: (err) => {
            showAlert(err.response?.data || "Có lỗi xảy ra!");
        },
    });

    const handleCode = (code) => {
        mutate(code);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        mutate(formData.get("code"));
    };

    return (
        <div className="flex flex-col md:flex-row w-full">
            <div className="w-col-num-4 h-col-num-4 border-e-2 border-black border-b-2 md:border-b-0">
                <Scanner
                    onScan={(res) => {
                        handleCode(res[0].rawValue);
                    }}
                    allowMultiple
                    paused={isPending}
                />
            </div>
            <form
                ref={formRef}
                className="h-full p-[10px] flex flex-col items-center gap-[10px]"
                onSubmit={handleSubmit}
            >
                <InputField
                    id="code"
                    placeholder="Nhập mã vé"
                    labelText="Mã vé"
                    required
                />
                <Button color="green" loading={isPending}>
                    Kiểm vé
                </Button>
            </form>
        </div>
    );
}
export default CheckTicket;
