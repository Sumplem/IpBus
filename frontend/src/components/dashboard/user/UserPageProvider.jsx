import { fetchRoles } from "@/api/user";
import { useQuery } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState } from "react";

const UserPageContext = createContext({
    focusUser: null,
    roles: null,
    setFocusUser: () => {},
    setRoles: () => {},
});

function UserPageProvider({ children }) {
    const [focusUser, setFocusUser] = useState(null);
    const [roles, setRoles] = useState(null);

    const { data } = useQuery({
        queryKey: ["roles"],
        queryFn: fetchRoles,
    });

    useEffect(() => {
        if (data) {
            setRoles(data);
        }
    }, [data]);

    return (
        <UserPageContext.Provider
            value={{ focusUser, setFocusUser, roles, setRoles }}
        >
            {children}
        </UserPageContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useUserContext = () => useContext(UserPageContext);

export default UserPageProvider;
