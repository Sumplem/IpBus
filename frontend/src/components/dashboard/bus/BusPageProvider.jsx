import { getBusTypes } from "@/api/bus";
import { useQuery } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState } from "react";

const BusPageContext = createContext({
    focusBus: null,
    busTypes: null,
    setFocusBus: () => {},
    setBusTypes: () => {},
});

function BusPageProvider({ children }) {
    const [focusBus, setFocusBus] = useState(null);
    const [busTypes, setBusTypes] = useState(null);

    const { data } = useQuery({
        queryKey: ["busTypes"],
        queryFn: getBusTypes,
    });

    useEffect(() => {
        if (data) {
            setBusTypes(data);
        }
    }, [data]);

    return (
        <BusPageContext.Provider
            value={{ focusBus, busTypes, setFocusBus, setBusTypes }}
        >
            {children}
        </BusPageContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useBusContext = () => useContext(BusPageContext);

export default BusPageProvider;
