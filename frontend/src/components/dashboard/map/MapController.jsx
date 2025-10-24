import { useMap } from "@vis.gl/react-google-maps";
import { useEffect } from "react";

function MapController({ focusLocation, marker }) {
    const map = useMap();

    useEffect(() => {
        if (map && focusLocation) {
            map.panTo(focusLocation);
        }
        if (marker) {
            marker.position = focusLocation;
        }
    }, [map, focusLocation, marker]);
}
export default MapController;
