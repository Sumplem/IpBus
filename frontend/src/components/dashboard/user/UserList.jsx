import { fetchUsers, updateUserStatus } from "@/api/user";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useUserContext } from "./UserPageProvider";
import InputField from "@/components/mini_components/InputField";
import DashBoardList, {
    DashBoardListItem,
} from "@/components/mini_components/DashBoardList";
import Dropdown from "@/components/mini_components/Dropdown";
import { Icon } from "@iconify/react";
import { showAlert } from "@/components/mini_components/AlertDialog";
import { showConfirm } from "@/components/mini_components/ConfirmDialog";
const filterUser = (users, name, roleId) => {
    if (!name && !roleId) {
        return users;
    }

    if (name && !roleId) {
        return users.filter(
            (user) => user.name.toLowerCase().search(name.toLowerCase()) !== -1
        );
    }

    if (!name && !roleId) {
        return users.filter((user) => user.role.id === roleId);
    }

    return users.filter(
        (bus) =>
            (bus.role.id === roleId) &
            (bus.name.toLowerCase().search(name.toLowerCase()) !== -1)
    );
};

function UserList() {
    const { focusUser, setFocusUser, roles } = useUserContext();

    const queryClient = useQueryClient();
    const { data = [], isLoading } = useQuery({
        queryKey: ["users"],
        queryFn: fetchUsers,
    });

    const [searchName, setSearchName] = useState("");
    const [roleId, setRoleId] = useState(null);
    const filterData = filterUser(data, searchName, roleId);

    const { mutate: lockMutate } = useMutation({
        mutationFn: ({ userId, isDisable }) =>
            updateUserStatus(userId, isDisable),
        onSuccess: (res) => {
            const index = data?.findIndex((e) => e.id == res.id);
            data?.splice(index, 1, res);
            queryClient.setQueryData(["users"], data);
        },
        onError: (err) => {
            showAlert(err.request?.data || "Thay đổi trạng thái thất bại");
        },
    });

    const handleLock = async (userId, isDisable) => {
        if (
            await showConfirm(
                isDisable
                    ? "Bạn muốn khóa tài khoản này?"
                    : "Bạn muốn mở khóa tài khoản này?"
            )
        )
            lockMutate({ userId, isDisable });
    };

    useEffect(() => {
        if (!focusUser && data.length) {
            setFocusUser(data[0]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data]);

    return (
        <div className="w-full h-full flex flex-col gap-[10px]">
            <div className="text-center font-bold text-lg">Danh người dùng</div>
            <div className="flex flex-row gap-gutter">
                <InputField
                    id="user_name_search"
                    className="w-col-num-2"
                    placeholder="Tên người dùng"
                    onChange={(e) => {
                        setSearchName(e.target.value);
                    }}
                />
                <div className="w-col-num-2">
                    <Dropdown
                        className="w-col-num-2"
                        onValueChange={(value) => {
                            setRoleId(value);
                        }}
                    >
                        <Dropdown.Button placeholder="Vai trò" />
                        <Dropdown.List>
                            <Dropdown.Item value={null}>Tất cả</Dropdown.Item>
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
                </div>
            </div>
            <div className="w-full h-full border-2 border-black rounded-2xl overflow-hidden">
                <DashBoardList loading={isLoading}>
                    {filterData?.map((user) => (
                        <DashBoardListItem
                            key={`user_${user.id}`}
                            onClick={() => {
                                setFocusUser(user);
                            }}
                            sellected={user.id == focusUser?.id}
                            customButtons={[
                                <div
                                    key="custom_1"
                                    className={`p-[10px] w-full h-full flex justify-center items-center  ${
                                        user.disable
                                            ? "hover:bg-green"
                                            : "hover:bg-red"
                                    }`}
                                    onClick={() =>
                                        handleLock(user.id, !user.disable)
                                    }
                                >
                                    <Icon
                                        icon={
                                            user.disable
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
                                <div>{user.name}</div>
                                <div>{user.role.name}</div>
                            </div>
                        </DashBoardListItem>
                    ))}
                </DashBoardList>
            </div>
        </div>
    );
}

export default UserList;
