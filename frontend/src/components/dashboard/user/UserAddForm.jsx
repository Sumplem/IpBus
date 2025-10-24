import { useRef } from "react";
import InputFieldWrapper from "@/components/mini_components/InputFieldWrapper";
import InputField from "@/components/mini_components/InputField";
import Button from "@/components/mini_components/Button";
import { Icon } from "@iconify/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { showAlert } from "@/components/mini_components/AlertDialog";
import Dropdown from "@/components/mini_components/Dropdown";
import { addUser } from "@/api/user";
import { useUserContext } from "./UserPageProvider";

function checkRePassword(passwordRef, input) {
    let password = passwordRef.current?.value;
    // let repassword = document.getElementById("signup_password")?.value;
    input.value != password
        ? input.setCustomValidity("Mật khẩu nhập lại không khớp!")
        : input.setCustomValidity("");
}

function UserAddForm() {
    const queryClient = useQueryClient();
    const { mutate: addMutation, isPending } = useMutation({
        mutationFn: ({ username, password, name, phoneNumber, roleId }) =>
            addUser(username, password, name, phoneNumber, roleId),
        onSuccess: (res) => {
            queryClient.setQueryData(["users"], (prev) => [...prev, res]);
            formRef.current?.reset();
        },
        onError: (err) => {
            showAlert(err.response?.data || "Thêm người dùng!");
        },
    });

    const formRef = useRef(null);
    const passwordRef = useRef(null);
    const { roles } = useUserContext();

    const handleSubmit = (e) => {
        e.preventDefault();
        addMutation({
            username: e.target["signup_user_name_add_form"].value,
            password: e.target["signup_password_add_form"].value,
            name: e.target["name_add_form"].value,
            phoneNumber: e.target["phone_number_add_form"].value,
            roleId: e.target["role_add_form"].value,
        });
    };

    return (
        <form
            ref={formRef}
            className="w-full flex flex-col gap-[10px] items-center"
            onSubmit={handleSubmit}
        >
            <div className="text-center font-bold text-lg">Thêm người dùng</div>
            <div className="flex flex-col gap-[10px]">
                <div className="flex flex-row gap-gutter">
                    <InputField
                        id="name_add_form"
                        className="w-col-num-2"
                        placeholder="Nhập họ và tên"
                        labelText="Họ và tên"
                        required
                    />
                    <InputField
                        type={"email"}
                        id="signup_user_name_add_form"
                        className="w-col-num-2"
                        placeholder="Nhập Email"
                        labelText="Email"
                        title={"Nhập đúng định dạng email"}
                        required
                    />
                </div>
                <div className="flex flex-row gap-gutter">
                    <InputField
                        ref={passwordRef}
                        type={"password"}
                        id="signup_password_add_form"
                        className="w-col-num-2"
                        placeholder="Nhập mật khẩu"
                        labelText="Mật khẩu"
                        pattern={
                            "(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z0-9@$!%*?&]{8,}"
                        }
                        title={
                            "Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ số và 1 ký tự đặc biệt"
                        }
                        required
                    />
                    <InputField
                        type={"password"}
                        id="re_password_add_form"
                        className="w-col-num-2"
                        placeholder="Nhập lại mật khẩu"
                        labelText="Nhập lại mật khẩu"
                        pattern={
                            "(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z0-9@$!%*?&]{8,}"
                        }
                        title={
                            "Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ số và 1 ký tự đặc biệt"
                        }
                        required
                        onInput={(input) =>
                            checkRePassword(passwordRef, input.target)
                        }
                    />
                </div>
                <div className="flex flex-row gap-gutter">
                    <InputField
                        type={"tel"}
                        id="phone_number_add_form"
                        className="w-col-num-2"
                        placeholder="Nhập số điện thoại"
                        labelText="Số điện thoại"
                        pattern={"[0-9]{10}"}
                        title={"Số điện thoại phải có 10 chữ số"}
                        required
                    />
                    <InputFieldWrapper
                        id="role_add_form"
                        className="w-col-num-2"
                        labelText="Vai trò"
                        required
                    >
                        <Dropdown
                            inputId="role_add_form"
                            className="w-col-num-2"
                            required
                        >
                            <Dropdown.Button placeholder="Chọn vai trò" />
                            <Dropdown.List className="max-h-40">
                                {roles?.map((role, index) => (
                                    <Dropdown.Item
                                        key={index}
                                        value={role.id}
                                        discribeValue={role.name}
                                    >
                                        {role.name}
                                    </Dropdown.Item>
                                ))}
                            </Dropdown.List>
                        </Dropdown>
                    </InputFieldWrapper>
                </div>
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

export default UserAddForm;
