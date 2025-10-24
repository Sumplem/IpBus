import { getTrip } from "@/api/trip";
import { Icon } from "@iconify/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { parse } from "iso8601-duration";
import { useParams } from "react-router-dom";
import BusSeatSelector from "./BusSeatSelector";
import { createContext, useContext, useEffect, useState } from "react";
import InputField from "../mini_components/InputField";
import Dropdown from "@/components/mini_components/Dropdown";
import RadioCheckBox from "../mini_components/RadioCheckBox";
import MapView from "./MapView";
import usePlaceAutoCompleteHook from "../dashboard/map/usePlaceAutoCompleteHook";
import Button from "../mini_components/Button";
import { booking } from "@/api/booking";
import { showAlert } from "../mini_components/AlertDialog";

const BookingDetailContext = createContext({
    busSeats: [],
    setBusSeats: () => {},
    currentRoute: null,
    setCurrentRoute: () => {},
});

const validateLocation = (route, mainLocation, setFunc, inputRef, location) => {
    if (!mainLocation) return;
    const radius = 20 * 1000;
    const distance =
        window.google.maps.geometry.spherical.computeDistanceBetween(
            mainLocation,
            location.geometry.location
        );

    if (distance <= radius) {
        setFunc(location);
        return;
    }
    if (!route) return;
    const polyline = new window.google.maps.Polyline({
        path: route.routes[0].overview_path,
    });

    const isOnRoute = window.google.maps.geometry.poly.isLocationOnEdge(
        location.geometry.location,
        polyline,
        0.005
    ); // tolerance in degrees (~1km)

    if (isOnRoute) {
        setFunc(location);
    } else {
        setFunc(null);
        inputRef.current.value = null;
        showAlert(
            "Xin hãy chọn vị trí trong vùng đưa đón hoặc gần tuyến đi 500m"
        );
    }
};

function BookingDetail() {
    const { id } = useParams();

    const {
        data: trip,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["trip"],
        queryFn: () => getTrip(id),
    });

    const [busSeats, setBusSeats] = useState(null);
    const [currentRoute, setCurrentRoute] = useState(null);
    const [midTransStart, setMidTransStart] = useState(false);
    const [midTransEnd, setMidTransEnd] = useState(false);
    const [pickupLocation, setPickupLocation] = useState(null);
    const [dropoffLocation, setDropoffLocation] = useState(null);
    const [inputPickup, setInputPickup] = useState(null);
    const [inputDropoff, setInputDropoff] = useState(null);

    const placeRefPickup = usePlaceAutoCompleteHook((e) =>
        validateLocation(
            currentRoute,
            trip.startLocation,
            setInputPickup,
            placeRefPickup,
            e
        )
    );
    const placeRefDropoff = usePlaceAutoCompleteHook((e) =>
        validateLocation(
            currentRoute,
            trip.endLocation,
            setInputDropoff,
            placeRefDropoff,
            e
        )
    );

    const { mutate: bookingMutate, isPending } = useMutation({
        mutationFn: ({
            tripId,
            name,
            email,
            phoneNumber,
            startLocation,
            endLocation,
            seatIds,
        }) =>
            booking(
                tripId,
                name,
                email,
                phoneNumber,
                startLocation,
                endLocation,
                seatIds
            ),
        onSuccess: (res) => {
            window.location.href = res;
        },
        onError: (err) => {
            console.log(err);
        },
    });

    useEffect(() => {
        if (!trip) return;
        const seats = trip.bus.type.busSeats.map((seat) => ({
            ...seat,
            isAvailable:
                trip.notAvialableSeats.findIndex((e) => e == seat.id) === -1,
            isSelected: false,
        }));
        setBusSeats(seats);
    }, [trip]);

    useEffect(() => {
        if (!inputPickup) {
            setPickupLocation(null);
            return;
        }

        setPickupLocation(
            inputPickup
                ? {
                      name: inputPickup.name,
                      address: inputPickup.formatted_address,
                      lat: inputPickup.geometry.location.lat(),
                      lng: inputPickup.geometry.location.lng(),
                  }
                : null
        );
    }, [inputPickup]);

    useEffect(() => {
        if (!inputDropoff) {
            setDropoffLocation(null);
            return;
        }
        setDropoffLocation(
            inputDropoff
                ? {
                      name: inputDropoff.name,
                      address: inputDropoff.formatted_address,
                      lat: inputDropoff.geometry.location.lat(),
                      lng: inputDropoff.geometry.location.lng(),
                  }
                : null
        );
    }, [inputDropoff]);

    if (isLoading)
        return (
            <div className="flex flex-grow justify-center items-center">
                <Icon icon="codex:loader" width={50} height={50} />
            </div>
        );

    if (isError)
        return (
            <div className="w-full h-full flex justify-center items-center">
                Có lỗi xảy ra
            </div>
        );

    if (!trip) return null;

    const travelTime = parse(trip.travelTime);
    const startLocations = [trip.startLocation, ...trip.pickupLocations];
    const endLocations = [trip.endLocation, ...trip.dropoffLocations];

    const handleSubmit = (e) => {
        e.preventDefault();
        const selectedSeatIds = busSeats
            .filter((e) => e.isSelected)
            .map((e) => e.id);

        if (selectedSeatIds.length === 0) {
            showAlert("Xin hãy chọn chỗ ngồi!");
            return;
        }

        bookingMutate({
            tripId: trip.id,
            name: e.target["booking_name"].value,
            email: e.target["booking_email"].value,
            phoneNumber: e.target["booking_phone_number"].value,
            startLocation: { ...pickupLocation },
            endLocation: { ...dropoffLocation },
            seatIds: selectedSeatIds,
        });
    };

    return (
        <BookingDetailContext.Provider
            value={{ busSeats, setBusSeats, currentRoute, setCurrentRoute }}
        >
            <form
                className="px-padding md:px-col-head-2 flex flex-col w-full h-full gap-12 py-4 min-h-0 overflow-scroll hide-scroll-bar [&::-webkit-scrollbar]:hidden"
                onSubmit={handleSubmit}
            >
                <div className="flex flex-row w-full justify-center items-center gap-2">
                    <div className="flex flex-col items-center">
                        <div className="text-green font-bold">
                            {trip.startLocation.name}
                        </div>
                        <div>
                            {format(trip.startTime, "HH:mm a dd/MM/yyyy")}
                        </div>
                    </div>
                    <div className="text-red border-b-2 border-black border-dashed text-center flex flex-grow justify-center">
                        {`${travelTime.hours}H:${travelTime.minutes}M`}
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="text-green font-bold">
                            {trip.endLocation.name}
                        </div>
                        <div>{format(trip.endTime, "HH:mm a dd/MM/yyyy")}</div>
                    </div>
                </div>
                <div className="w-full gap-gutter grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10 lg:col-span-2">
                    <div className="w-full md:col-span-1 lg:col-span-3 lg:row-span-2">
                        <BusSeatSelector price={trip.price} />
                    </div>
                    {/* <div className="flex flex-col gap-4 w-full md:w-col-num-3"> */}
                    <div className="flex flex-col w-full gap-2 lg:col-span-7">
                        <div className="text-2xl font-bold">
                            Thông tin khách hàng
                        </div>
                        <InputField
                            id="booking_name"
                            labelText="Họ và tên"
                            placeholder="Nhập họ và tên"
                            required
                        />
                        <InputField
                            type="email"
                            id="booking_email"
                            labelText="Email"
                            placeholder="Nhập email"
                            title="Nhập đúng định dạng email"
                            required
                        />
                        <InputField
                            id="booking_phone_number"
                            labelText="Số điện thoại"
                            placeholder="Nhập số điện thoại"
                            pattern="[0-9]{10}"
                            title="Số điện thoại phải có 10 chữ số"
                            required
                        />
                    </div>
                    <div className="flex flex-col-reverse w-full gap-gutter md:flex-row md:col-span-2 lg:col-start-4 lg:col-span-7">
                        <div className="flex flex-col w-full gap-2 md:w-col-num-3">
                            <div className="text-2xl font-bold">
                                Thông tin đưa đón
                            </div>
                            <div className="w-full flex flex-col">
                                <div className="flex flex-row gap-2 mb-2">
                                    <div>
                                        Điểm đón
                                        <span className="text-red">*</span>
                                    </div>
                                    <RadioCheckBox
                                        label="Trung chuyển"
                                        onChange={(value) => {
                                            setMidTransStart(value);
                                            setPickupLocation(null);
                                            placeRefPickup.current.value = null;
                                        }}
                                    />
                                </div>
                                <InputField
                                    ref={placeRefPickup}
                                    placeholder="Nhập điểm đón"
                                    className={!midTransStart ? "hidden" : ""}
                                    required={midTransStart}
                                />
                                {!midTransStart && (
                                    <Dropdown
                                        onValueChange={(e) => {
                                            setPickupLocation(
                                                startLocations[e]
                                            );
                                        }}
                                        required={true}
                                    >
                                        <Dropdown.Button placeholder="Chọn điểm đón" />
                                        <Dropdown.List className="max-h-40">
                                            {startLocations?.map(
                                                (location, index) => (
                                                    <Dropdown.Item
                                                        key={index}
                                                        value={index}
                                                        discribeValue={
                                                            location.name
                                                        }
                                                    >
                                                        {location.name}
                                                    </Dropdown.Item>
                                                )
                                            )}
                                        </Dropdown.List>
                                    </Dropdown>
                                )}
                            </div>
                            <div className="w-full flex flex-col">
                                <div className="flex flex-row gap-2 mb-2">
                                    <div>
                                        Điểm đưa
                                        <span className="text-red">*</span>
                                    </div>
                                    <RadioCheckBox
                                        label="Trung chuyển"
                                        onChange={(value) => {
                                            setMidTransEnd(value);
                                            setDropoffLocation(null);
                                            placeRefDropoff.current.value =
                                                null;
                                        }}
                                    />
                                </div>

                                <InputField
                                    ref={placeRefDropoff}
                                    placeholder="Nhập điểm đưa"
                                    className={!midTransEnd ? "hidden" : ""}
                                    required={midTransEnd}
                                />
                                {!midTransEnd && (
                                    <Dropdown
                                        onValueChange={(e) => {
                                            setDropoffLocation(endLocations[e]);
                                        }}
                                        required={true}
                                    >
                                        <Dropdown.Button placeholder="Chọn điểm đưa" />
                                        <Dropdown.List className="max-h-40">
                                            {endLocations?.map(
                                                (location, index) => (
                                                    <Dropdown.Item
                                                        key={index}
                                                        value={index}
                                                        discribeValue={
                                                            location.name
                                                        }
                                                    >
                                                        {location.name}
                                                    </Dropdown.Item>
                                                )
                                            )}
                                        </Dropdown.List>
                                    </Dropdown>
                                )}
                            </div>
                            <div className="w-full h-full flex justify-center items-center">
                                <Button color="green" loading={isPending}>
                                    Đặt vé
                                </Button>
                            </div>
                        </div>
                        <div className="w-col-num-4 h-col-num-4 border-black border-2 rounded-lg overflow-hidden md:w-col-num-3 md:h-col-num-3 lg:w-col-num-4 lg:h-col-num-4">
                            <MapView
                                startLocation={{
                                    lat: trip.startLocation.lat,
                                    lng: trip.startLocation.lng,
                                }}
                                endLocation={{
                                    lat: trip.endLocation.lat,
                                    lng: trip.endLocation.lng,
                                }}
                                pickupLocation={pickupLocation}
                                dropoffLocation={dropoffLocation}
                            />
                        </div>
                    </div>
                </div>
            </form>
        </BookingDetailContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useBookingDetailContext = () => useContext(BookingDetailContext);

export default BookingDetail;
