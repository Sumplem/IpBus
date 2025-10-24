import axios from "axios";
import { getAuthHeader } from "./AxiosConfig";

export const getBookedTickets = async () => {
    return (await axios.get("ticket/booked", getAuthHeader())).data;
};

export const checkInTicket = async (tripId, code) => {
    return (
        await axios.post("ticket/checkin", { tripId, code }, getAuthHeader())
    ).data;
};

export const getCustomers = async (tripId) => {
    return (
        await axios.get(`ticket/get_all_customer/${tripId}`, getAuthHeader())
    ).data;
};
