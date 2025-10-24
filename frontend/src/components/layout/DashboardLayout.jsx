import { Icon } from "@iconify/react/dist/iconify.js";
import { NavLink, Outlet } from "react-router-dom";

const menuItemsData = [
    {
        name: "TUYẾN XE",
        logo: <Icon icon="tabler:bus-stop" width="24" height="24" />,
        to: "/dashboard",
    },
    {
        name: "XE",
        logo: <Icon icon="tabler:bus" width="24" height="24" />,
        to: "/dashboard/bus",
    },
    {
        name: "NGƯỜI DÙNG",
        logo: <Icon icon="icon-park-outline:people" width="24" height="24" />,
        to: "/dashboard/user",
    },
    {
        name: "VÉ XE",
        logo: <Icon icon="ion:ticket-outline" width="24" height="24" />,
        to: "/dashboard/ticket",
    },
];

function DashboardLayout() {
    return (
        <div className="flex flex-row justify-between flex-1">
            <div className="flex flex-col h-full w-col-tail-1 max-w-col-num-2 bg-black">
                {menuItemsData.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.to}
                        className={({ isActive }) =>
                            `${
                                isActive
                                    ? "bg-white text-black"
                                    : "hover:bg-white hover:text-black text-white"
                            } flex flex-row gap-1 p-[10px]  cursor-pointer text-nowrap overflow-hidden`
                        }
                        end
                    >
                        <div>{item.logo}</div>
                        <div>{item.name}</div>
                    </NavLink>
                ))}
            </div>
            <div className="flex h-full py-4 ps-gutter pe-col-head-1">
                <Outlet />
            </div>
        </div>
    );
}

export default DashboardLayout;
