import axios from "axios";
import { getAuthHeader } from "./AxiosConfig";

export const fetchBusRoutes = async () => {
    return (await axios.get("bus_route/list")).data;
};

export const getMainLocations = async () => {
    return (await axios.get("location/main_location")).data;
};

export const addBusRoute = async (
    travelTime,
    price,
    startLocationId,
    endLocationId
) => {
    return (
        await axios.post(
            "bus_route",
            {
                travelTime,
                price,
                startLocationId,
                endLocationId,
            },
            getAuthHeader()
        )
    ).data;
};

export const deleteBusRoute = async (id) => {
    return (await axios.delete(`bus_route/${id}`, getAuthHeader())).data;
};

export const addLocationToBusRoute = async (
    busRouteId,
    isPickupLocation,
    name,
    address,
    lat,
    lng
) => {
    return (
        await axios.post(
            `bus_route/${busRouteId}/location`,
            {
                isPickupLocation: isPickupLocation,
                location: {
                    name,
                    address,
                    lat,
                    lng,
                },
            },
            getAuthHeader()
        )
    ).data;
};

export const deleteLocationFromBusRoute = async (
    busRouteId,
    isPickupLocation,
    locationId
) => {
    return (
        await axios.delete(
            `bus_route/${busRouteId}/location?locationId=${locationId}&&isPickupLocation=${isPickupLocation}`,
            getAuthHeader()
        )
    ).data;
};

export const addScheduleToBusRoute = async (busRouteID, name) => {
    return (
        await axios.post(
            `/bus_route/${busRouteID}/schedule`,
            {
                name: name ?? "",
            },
            getAuthHeader()
        )
    ).data;
};

export const deleteScheduleFromBusRoute = async (busRouteID, scheduleId) => {
    return (
        await axios.delete(
            `/bus_route/${busRouteID}/schedule?scheduleId=${scheduleId}`,
            getAuthHeader()
        )
    ).data;
};

export const addDetailToSchedule = async (
    scheduleId,
    departureTime,
    tripNumber
) => {
    return (
        await axios.post(
            `/schedule/${scheduleId}/detail`,
            {
                departureTime,
                tripNumber,
            },
            getAuthHeader()
        )
    ).data;
};

export const deleteDetailFromSchedule = async (scheduleId, detailId) => {
    return (
        await axios.delete(
            `/schedule/${scheduleId}/detail?detailId=${detailId}`,
            getAuthHeader()
        )
    ).data;
};

export const changeDetailDaysInWeek = async (scheduleId, daysInWeek) => {
    return (
        await axios.put(
            `/schedule/${scheduleId}/days_in_week?value=${daysInWeek}`,
            {},
            getAuthHeader()
        )
    ).data;
};

export const addMainLocation = async (name, address, lat, lng) => {
    return (
        await axios.post(
            `location`,
            {
                name,
                address,
                lat,
                lng,
                isMainLocation: true,
            },
            getAuthHeader()
        )
    ).data;
};

export const deleteLocation = async (locationId) => {
    return (await axios.delete(`location/${locationId}`, getAuthHeader())).data;
};
