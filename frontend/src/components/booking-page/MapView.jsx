import { AdvancedMarker, Map } from "@vis.gl/react-google-maps";
import Directions from "../dashboard/map/Directions";
import { SubLocationPin } from "../dashboard/map/CustomPinElement";
import { useBookingDetailContext } from "./BookingDetail";
import Circle from "../dashboard/map/Circle";

function MapView({
    startLocation,
    endLocation,
    pickupLocation,
    dropoffLocation,
}) {
    const { setCurrentRoute } = useBookingDetailContext();

    return (
        <Map
            mapId="booking_map"
            style={{ width: "100%", height: "100%" }}
            defaultCenter={{ lat: 21.0285, lng: 105.8542 }}
            defaultZoom={10}
            gestureHandling={"greedy"}
            disableDefaultUI={true}
        >
            <Directions
                origin={startLocation}
                destination={endLocation}
                setCurrentRoute={setCurrentRoute}
            />
            <AdvancedMarker position={pickupLocation}>
                <SubLocationPin glyph={"↑"} />
            </AdvancedMarker>
            <AdvancedMarker position={dropoffLocation}>
                <SubLocationPin glyph={"↓"} />
            </AdvancedMarker>
            <Circle
                center={startLocation}
                radius={20000}
                options={{
                    fillColor: "#555932",
                    strokeColor: "#555932",
                    strokeOpacity: 0.8,
                    fillOpacity: 0.25,
                }}
            />
            <Circle
                center={endLocation}
                radius={20000}
                options={{
                    fillColor: "#555932",
                    strokeColor: "#555932",
                    strokeOpacity: 0.8,
                    fillOpacity: 0.25,
                }}
            />
        </Map>
    );
}

export default MapView;
