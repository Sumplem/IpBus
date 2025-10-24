import axios from "axios";
import { getAuthHeader } from "./AxiosConfig";

export const fetchUsers = async () => {
    return (await axios.get("user/list", getAuthHeader())).data;
};

export const fetchRoles = async () => {
    return (await axios.get("user/role/list", getAuthHeader())).data;
};

export const updateUserStatus = async (id, isDisable) => {
    return (
        await axios.put(
            `user/${id}/status?disable=${isDisable}`,
            {},
            getAuthHeader()
        )
    ).data;
};

export const addUser = async (
    username,
    password,
    name,
    phoneNumber,
    roleId
) => {
    return (
        await axios.post(
            "auth/register_admin",
            { username, password, name, phoneNumber, roleId },
            getAuthHeader()
        )
    ).data;
};
