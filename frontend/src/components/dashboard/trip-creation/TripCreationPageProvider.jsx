import { fetchBusRoutes } from "@/api/busRoute";
import { useQuery } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState } from "react";

const TripCreationPageContext = createContext({
    isLoading: false,
    busRoutes: [],
    setBusRoutes: () => {},
    plandedTrips: [],
    setPlandedTrips: () => {},
});

function TripCreationPageProvider({ children }) {
    const [busRoutes, setBusRoutes] = useState([]);
    const [plandedTrips, setPlandedTrips] = useState([]);
    const { data = [], isLoading } = useQuery({
        queryKey: ["busRoutes"],
        queryFn: fetchBusRoutes,
    });

    useEffect(() => {
        if (!data | (data.length === 0)) return;
        setBusRoutes(data.map((e) => ({ ...e, selected: false })));
    }, [data]);

    return (
        <TripCreationPageContext.Provider
            value={{
                isLoading,
                busRoutes,
                setBusRoutes,
                plandedTrips,
                setPlandedTrips,
            }}
        >
            {children}
        </TripCreationPageContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTripCreationContext = () => useContext(TripCreationPageContext);

export default TripCreationPageProvider;
