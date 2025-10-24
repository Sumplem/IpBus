import axios from "axios";
import { getAuthHeader } from "./AxiosConfig";

export const planningTrip = async (routeIds, startDate, endDate) => {
    return (
        await axios.post(
            "trip/plan",
            {
                routeIds,
                startDate,
                endDate,
            },
            getAuthHeader()
        )
    ).data;
};

export const getTrip = async (tripId) => {
    return (await axios.get(`trip/${tripId}`)).data;
};

export const searchTrip = async (
    startLocation,
    endLocation,
    dateStart,
    dateEnd,
    time,
    page = 0
) => {
    return (
        await axios.get("trip", {
            params: {
                startLocation,
                endLocation,
                dateStart,
                dateEnd,
                time,
                page,
            },
        })
    ).data;
};

export const getModerateList = async () => {
    return (await axios.get("trip/moderate_trips", getAuthHeader())).data;
};
