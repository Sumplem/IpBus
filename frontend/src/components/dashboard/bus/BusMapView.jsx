import { AdvancedMarker, Map } from "@vis.gl/react-google-maps";
import { useBusContext } from "./BusPageProvider";
function BusMapView({ mapId }) {
    const { focusBus } = useBusContext();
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
                {focusBus && (
                    <AdvancedMarker
                        position={{
                            lat: focusBus.lat ?? 0,
                            lng: focusBus.lng ?? 0,
                        }}
                    />
                )}
            </Map>
        </div>
    );
}
export default BusMapView;
