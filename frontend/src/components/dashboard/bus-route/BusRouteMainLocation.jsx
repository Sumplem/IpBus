import {
    AdvancedMarker,
    Map,
    Pin,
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
import { AddPin } from "../map/CustomPinElement";
import DashBoardList, {
    DashBoardListItem,
} from "../../mini_components/DashBoardList";
import { showConfirm } from "../../mini_components/ConfirmDialog";
import { showAlert } from "../../mini_components/AlertDialog";
import { useBusRouteContext } from "./BusRoutePageProvider";
import { useMutation } from "@tanstack/react-query";
import { addMainLocation, deleteLocation } from "../../../api/busRoute";
function BusRouteMainLocation({ mapId }) {
    const [selectedPlace, setSelectedPlace] = useState(null);

    const [addedPlace, setAddedPlace] = useState(null);
    const placeRef = usePlaceAutoCompleteHook(setAddedPlace);
    const [markerRef, marker] = useAdvancedMarkerRef();
    const nameInputRef = useRef();

    const { mainLocations, setMainLocations } = useBusRouteContext();

    useEffect(() => {
        if (!mainLocations) return;
        let data = null;
        if (selectedPlace) {
            data = mainLocations.find(
                (location) => location.id == selectedPlace.id
            );
        }
        if (!data) {
            data = mainLocations[0];
        }
        setSelectedPlace(data);
        placeRef.current.value = null;
        setAddedPlace(null);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mainLocations]);

    useEffect(() => {
        if (!nameInputRef.current) return;
        nameInputRef.current.value = addedPlace ? addedPlace.name : null;
    }, [addedPlace]);

    const { mutate: addMutate, isPending: isLoading } = useMutation({
        mutationFn: ({ name, address, lat, lng }) =>
            addMainLocation(name, address, lat, lng),
        onSuccess: (res) => {
            setMainLocations((prev) => [...prev, res]);
        },
        onError: (err) => {
            showAlert(err.response?.data || "Thêm địa điểm thất bại!");
        },
    });

    const { mutate: deleteMutate } = useMutation({
        mutationFn: deleteLocation,
        onSuccess: (res) => {
            setMainLocations((prev) => {
                return prev.filter((e) => e.id !== res.id);
            });
        },
        onError: (err) => {
            showAlert(err.response?.data || "Xóa địa điểm thất bại!");
        },
    });

    const handelSubmit = (e) => {
        e.preventDefault();
        if (!addedPlace) return;
        addMutate({
            name: nameInputRef.current.value,
            address: addedPlace.formatted_address,
            lat: addedPlace.geometry.location.lat(),
            lng: addedPlace.geometry.location.lng(),
        });
    };

    const handleDeleteLocation = async (locationId) => {
        if (!locationId) return;
        if (!(await showConfirm("Bạn muốn xóa địa điểm này?"))) return;
        deleteMutate(locationId);
    };

    return (
        <div className="w-full h-full flex flex-row">
            <div className="h-full w-col-num-5 border-r-2 min-h-0">
                <Map
                    style={{ width: "100%", height: "100%" }}
                    defaultCenter={
                        selectedPlace
                            ? { lat: selectedPlace.lat, lng: selectedPlace.lng }
                            : { lat: 21.0285, lng: 105.8542 }
                    }
                    defaultZoom={10}
                    gestureHandling={"greedy"}
                    disableDefaultUI={true}
                    mapId={mapId}
                >
                    {mainLocations?.map((location) => (
                        <AdvancedMarker
                            key={`location_marker_${location.id}`}
                            id={location.id}
                            position={{
                                lat: location.lat,
                                lng: location.lng,
                            }}
                        >
                            <Pin />
                        </AdvancedMarker>
                    ))}
                    <AdvancedMarker ref={markerRef} position={null}>
                        <AddPin />
                    </AdvancedMarker>
                    <MapController
                        focusLocation={addedPlace?.geometry.location}
                        marker={marker}
                    />
                    <MapController focusLocation={selectedPlace} />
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
                                id="main_location_address"
                                placeholder="Nhập địa chỉ"
                                labelText="Địa chỉ"
                                required
                            />
                            <InputField
                                ref={nameInputRef}
                                className="w-full"
                                id="main_location_name"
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
                                loading={isLoading}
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
                    {mainLocations?.map((location) => (
                        <DashBoardListItem
                            key={`location_${location.id}`}
                            onClick={() => {
                                setSelectedPlace(location);
                            }}
                            onDelete={() => {
                                handleDeleteLocation(location.id);
                            }}
                            sellected={selectedPlace?.id == location.id}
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

export default BusRouteMainLocation;
