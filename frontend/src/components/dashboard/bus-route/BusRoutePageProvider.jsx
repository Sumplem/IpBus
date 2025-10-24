import { useQuery } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState } from "react";
import { getMainLocations } from "../../../api/busRoute";

const BusRoutePageContext = createContext({
    focusBusRoute: null,
    mainLocations: null,
    setFocusBusRoute: () => {},
    setMainLocations: () => {},
});

function BusRoutePageProvider({ children }) {
    const [focusBusRoute, setFocusBusRoute] = useState(null);
    const [mainLocations, setMainLocations] = useState(null);

    const { data } = useQuery({
        queryKey:["mainLocations"],
        queryFn: getMainLocations,
    });

    useEffect(() => {
        if (data) {
            setMainLocations(data);
        }
    }, [data]);

    return (
        <BusRoutePageContext.Provider
            value={{
                // busRouteFullData,
                focusBusRoute,
                mainLocations,
                // setBusRouteFullData,
                setFocusBusRoute,
                setMainLocations,
            }}
        >
            {children}
        </BusRoutePageContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useBusRouteContext = () => useContext(BusRoutePageContext);

export default BusRoutePageProvider;
