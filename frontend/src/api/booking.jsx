import axios from "axios";
import { getAuthHeader } from "./AxiosConfig";
import { getIsLoggedLocalStorage } from "@/storage/setLocalStorage";

export const booking = async (
    tripId,
    name,
    email,
    phoneNumber,
    startLocation,
    endLocation,
    seatIds
) => {
    const isLogin = getIsLoggedLocalStorage();
    return (
        await axios.post(
            "/payment/booking",
            {
                tripId,
                name,
                email,
                phoneNumber,
                startLocation,
                endLocation,
                seatIds,
            },
            isLogin ? getAuthHeader() : null
        )
    ).data;
};

export const confirm = async (urlData) => {
    return (await axios.get(`/payment/confirm${urlData}`)).data;
};

export const refund = async (ticketId) => {
    return (await axios.get(`/payment/refund/${ticketId}`, getAuthHeader()))
        .data;
};
