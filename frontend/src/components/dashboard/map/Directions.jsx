import { useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
import { useEffect, useRef, useState } from "react";

function Directions({
    origin,
    destination,
    travelMode = window.google.maps.TravelMode.DRIVING,
    setCurrentRoute = null,
}) {
    const map = useMap();
    const routeLibrary = useMapsLibrary("routes");
    const [directionService, setDirectionService] = useState();
    const [directionRenderer, setDirectionRenderer] = useState();

    const cacheRef = useRef({});

    useEffect(() => {
        if (!map || !routeLibrary) return;
        setDirectionService(new routeLibrary.DirectionsService());
        setDirectionRenderer(
            new routeLibrary.DirectionsRenderer({
                map,
                preserveViewport: false,
            })
        );
    }, [map, routeLibrary]);

    useEffect(() => {
        if (!directionService || !directionRenderer) return;

        const cacheKey = `${origin.lat}-${origin.lng}-${destination.lat}-${destination.lng}`;

        if (cacheRef.current[cacheKey]) {
            const cache = cacheRef.current[cacheKey];
            directionRenderer.setDirections(cache);
            setCurrentRoute?.(cache);

            const bound = new window.google.maps.LatLngBounds();
            cache.routes[0].overview_path.forEach((point) => {
                bound.extend(point);
            });
            map.fitBounds(bound);
            return;
        }

        directionService
            .route({
                origin: origin,
                destination: destination,
                travelMode: travelMode,
            })
            .then((res) => {
                directionRenderer.setDirections(res);
                setCurrentRoute?.(res);

                cacheRef.current[cacheKey] = res;

                const bound = new window.google.maps.LatLngBounds();
                res.routes[0].overview_path.forEach((point) => {
                    bound.extend(point);
                });
                map.fitBounds(bound);
            });
    }, [
        directionService,
        directionRenderer,
        origin,
        destination,
        travelMode,
        map,
        setCurrentRoute,
    ]);

    return null;
}
export default Directions;
