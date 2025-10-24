import { NavLink } from "react-router-dom";

function NavItem({ children, to, checkActive = true, onClick = null }) {
    return checkActive ? (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `${
                    isActive
                        ? "text-red"
                        : "text-white hover:text-red hover:bg-white"
                } flex h-full items-center justify-center text-center p-[10px] text-sm md:text-base`
            }
            onClick={onClick}
        >
            {children}
        </NavLink>
    ) : (
        <NavLink
            to={to}
            className={
                "text-white hover:text-red hover:bg-white flex h-full items-center p-[10px] text-sm md:text-base"
            }
            onClick={onClick}
        >
            {children}
        </NavLink>
    );
}

export default NavItem;
