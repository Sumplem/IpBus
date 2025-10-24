import { useMap } from "@vis.gl/react-google-maps";
import { useEffect } from "react";

function Circle({ center, radius, options }) {
    const map = useMap();

    useEffect(() => {
        if (!map) return;

        const circle = new window.google.maps.Circle({
            map,
            center,
            radius,
            ...(options || {}),
        });
        return () => circle.setMap(null);
    }, [map, center, radius, options]);

    return null;
}

export default Circle;
