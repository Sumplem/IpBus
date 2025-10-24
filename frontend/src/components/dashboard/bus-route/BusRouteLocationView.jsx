import {
    AdvancedMarker,
    Map,
    useAdvancedMarkerRef,
} from "@vis.gl/react-google-maps";
import Button from "../../mini_components/Button";
import InputField from "../../mini_components/InputField";
// import RadioCheckBox from "../../mini_components/Radio";
import CollapseBox from "../../mini_components/CollapseBox";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect, useRef, useState } from "react";
import MapController from "../map/MapController";
import usePlaceAutoCompleteHook from "../map/usePlaceAutoCompleteHook";
import { AddPin, SubLocationPin } from "../map/CustomPinElement";
import DashBoardList, {
    DashBoardListItem,
} from "../../mini_components/DashBoardList";
import { showConfirm } from "../../mini_components/ConfirmDialog";
import { showAlert } from "../../mini_components/AlertDialog";
import { useBusRouteContext } from "./BusRoutePageProvider";
import { useMutation } from "@tanstack/react-query";
import {
    addLocationToBusRoute,
    deleteLocationFromBusRoute,
} from "../../../api/busRoute";

function BusRouteLocationView({ mapId, isPickupLocation = false }) {
    const [focusLocation, setFocusLocation] = useState(null);
    const [selectedPlace, setSelectedPlace] = useState(null);
    const placeRef = usePlaceAutoCompleteHook(setSelectedPlace);
    const [markerRef, marker] = useAdvancedMarkerRef();
    const nameInputRef = useRef();

    const { focusBusRoute, setFocusBusRoute } = useBusRouteContext();
    const mainLocation = isPickupLocation
        ? focusBusRoute?.startLocation
        : focusBusRoute?.endLocation;
    const locations = isPickupLocation
        ? focusBusRoute?.pickupLocations
        : focusBusRoute?.dropoffLocations;

    useEffect(() => {
        if (!mainLocation | !placeRef) return;
        setFocusLocation(mainLocation);
        placeRef.current.value = null;
        setSelectedPlace(null);
    }, [mainLocation, placeRef]);

    useEffect(() => {
        if (!nameInputRef.current) return;
        nameInputRef.current.value = selectedPlace ? selectedPlace.name : null;
    }, [selectedPlace]);

    const { mutate: addMutate, isPending } = useMutation({
        mutationFn: ({
            busRouteId,
            isPickupLocation,
            name,
            address,
            lat,
            lng,
        }) =>
            addLocationToBusRoute(
                busRouteId,
                isPickupLocation,
                name,
                address,
                lat,
                lng
            ),
        onSuccess: (res) => {
            setFocusBusRoute(res);
        },
        onError: (err) => {
            showAlert(err.response?.data || "Thêm địa điểm thất bại!");
        },
    });

    const { mutate: deleteMutate } = useMutation({
        mutationFn: ({ busRouteId, isPickupLocation, locationId }) =>
            deleteLocationFromBusRoute(
                busRouteId,
                isPickupLocation,
                locationId
            ),
        onSuccess: (res) => {
            setFocusBusRoute(res);
        },
        onError: (err) => {
            showAlert(err.response?.data || "Thêm địa điểm thất bại!");
        },
    });

    const handelSubmit = (e) => {
        e.preventDefault();
        if (!selectedPlace | !focusBusRoute) return;
        addMutate({
            busRouteId: focusBusRoute.id,
            isPickupLocation,
            name: nameInputRef.current.value,
            address: selectedPlace.formatted_address,
            lat: selectedPlace.geometry.location.lat(),
            lng: selectedPlace.geometry.location.lng(),
        });
    };

    const handleDeleteLocation = async (locationId) => {
        if (!focusBusRoute) return;
        if (!(await showConfirm("Bạn muốn xóa địa điểm này?"))) return;
        deleteMutate({
            busRouteId: focusBusRoute.id,
            isPickupLocation,
            locationId,
        });
    };

    return (
        <div className="w-full h-full flex flex-row">
            <div className="h-full w-col-num-5 border-r-2 min-h-0">
                <Map
                    style={{ width: "100%", height: "100%" }}
                    defaultCenter={
                        mainLocation
                            ? { lat: mainLocation.lat, lng: mainLocation.lng }
                            : { lat: 21.0285, lng: 105.8542 }
                    }
                    defaultZoom={10}
                    gestureHandling={"greedy"}
                    disableDefaultUI={true}
                    mapId={mapId}
                >
                    {mainLocation ? (
                        <AdvancedMarker
                            id="main_location"
                            position={{
                                lat: mainLocation.lat,
                                lng: mainLocation.lng,
                            }}
                        />
                    ) : (
                        <AdvancedMarker
                            position={{ lat: 21.0285, lng: 105.8542 }}
                        />
                    )}
                    {locations?.map((location) => (
                        <AdvancedMarker
                            key={`location_marker_${location.id}`}
                            id={location.id}
                            position={{
                                lat: location.lat,
                                lng: location.lng,
                            }}
                        >
                            <SubLocationPin />
                        </AdvancedMarker>
                    ))}
                    <AdvancedMarker ref={markerRef} position={null}>
                        <AddPin />
                    </AdvancedMarker>
                    <MapController
                        focusLocation={selectedPlace?.geometry.location}
                        marker={marker}
                    />
                    <MapController focusLocation={focusLocation} />
                </Map>
            </div>
            <div className="flex flex-1 flex-col py-[10px] gap-[10px] divide-y-2 divide-black">
                <div className="px-[10px]">
                    <CollapseBox buttonText={"Thêm địa điểm"}>
                        <form
                            className="flex flex-col items-center gap-2"
                            onSubmit={handelSubmit}
                        >
                            <InputField
                                ref={placeRef}
                                className="w-full"
                                id={`address_${
                                    isPickupLocation ? "pickup" : "dropoff"
                                }`}
                                placeholder="Nhập địa chỉ"
                                labelText="Địa chỉ"
                                required
                            />
                            <InputField
                                ref={nameInputRef}
                                className="w-full"
                                id={`location_name_${
                                    isPickupLocation ? "pickup" : "dropoff"
                                }`}
                                placeholder="Nhập tên gọi"
                                labelText="Tên gọi"
                                required
                            />
                            {/* <RadioCheckBox
                                id={`mid_trans_${
                                    isPickupLocation ? "pickup" : "dropoff"
                                }`}
                                label={"Trung chuyển"}
                                className={"w-full"}
                            /> */}
                            <Button
                                className="w-min justify-center flex flex-row"
                                color={"green"}
                                loading={isPending}
                            >
                                <div className="flex items-center justify-center">
                                    <Icon
                                        icon="material-symbols:add"
                                        height="24"
                                        width="24"
                                    />
                                    Thêm
                                </div>
                            </Button>
                        </form>
                    </CollapseBox>
                </div>
                <DashBoardList>
                    {mainLocation && (
                        <DashBoardListItem
                            onClick={() => {
                                setFocusLocation(mainLocation);
                            }}
                            sellected={focusLocation?.id == mainLocation.id}
                        >
                            <div className="flex flex-col">
                                <div className="font-semibold">
                                    {mainLocation.name}
                                </div>
                                <div className="font-light">
                                    {mainLocation.address}
                                </div>
                            </div>
                        </DashBoardListItem>
                    )}
                    {locations?.map((location) => (
                        <DashBoardListItem
                            key={`location_${location.id}`}
                            onClick={() => {
                                setFocusLocation(location);
                            }}
                            onDelete={() => {
                                handleDeleteLocation(location.id);
                            }}
                            sellected={focusLocation?.id == location.id}
                        >
                            <div className="flex flex-col">
                                <div className="font-semibold">
                                    {location.name}
                                </div>
                                <div className="font-light">
                                    {location.address}
                                </div>
                            </div>
                        </DashBoardListItem>
                    ))}
                </DashBoardList>
            </div>
        </div>
    );
}
export default BusRouteLocationView;
