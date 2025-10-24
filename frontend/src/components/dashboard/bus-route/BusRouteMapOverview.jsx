import { AdvancedMarker, Map } from "@vis.gl/react-google-maps";
import Directions from "../map/Directions";
import { SubLocationPin } from "../map/CustomPinElement";
import { useBusRouteContext } from "./BusRoutePageProvider";
function BusRouteMapOverview({ mapId }) {
    const { focusBusRoute } = useBusRouteContext();

    return (
        <div className="w-full h-full">
            <Map
                style={{ width: "100%", height: "100%" }}
                defaultCenter={{ lat: 21.0285, lng: 105.8542 }}
                defaultZoom={10}
                gestureHandling={"greedy"}
                disableDefaultUI={true}
                mapId={mapId}
            >
                {focusBusRoute && (
                    <Directions
                        origin={{
                            lat: focusBusRoute.startLocation.lat,
                            lng: focusBusRoute.startLocation.lng,
                        }}
                        destination={{
                            lat: focusBusRoute.endLocation.lat,
                            lng: focusBusRoute.endLocation.lng,
                        }}
                    />
                )}
                {focusBusRoute?.pickupLocations?.map((location) => (
                    <AdvancedMarker
                        key={`overal_map_location_${location.id}`}
                        position={{ lat: location.lat, lng: location.lng }}
                    >
                        <SubLocationPin />
                    </AdvancedMarker>
                ))}
                {focusBusRoute?.dropoffLocations?.map((location) => (
                    <AdvancedMarker
                        key={`overal_map_location_${location.id}`}
                        position={{ lat: location.lat, lng: location.lng }}
                    >
                        <SubLocationPin />
                    </AdvancedMarker>
                ))}
            </Map>
        </div>
    );
}
export default BusRouteMapOverview;
