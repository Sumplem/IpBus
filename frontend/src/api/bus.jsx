import axios from "axios";
import { getAuthHeader } from "./AxiosConfig";

export const getBusTypes = async () => {
    return (await axios.get("busType/list")).data;
};

export const fetchBuses = async () => {
    return (await axios.get("bus/list")).data;
};

export const deleteBus = async (busId) => {
    return (await axios.delete(`bus/${busId}`, getAuthHeader())).data;
};

export const addBus = async (plateNumber, busTypeId) => {
    return (
        await axios.post(
            "bus",
            {
                plateNumber,
                type: {
                    id: busTypeId,
                },
            },
            getAuthHeader()
        )
    ).data;
};

export const updateBusStatus = async (id, isDisable) => {
    return (
        await axios.put(
            `bus/${id}/status?disable=${isDisable}`,
            {},
            getAuthHeader()
        )
    ).data;
};
