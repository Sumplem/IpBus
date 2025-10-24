import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

function Layout() {
    return (
        <div className="h-screen max-h-screen flex flex-col">
            <NavBar />
            <div className="flex w-full h-full min-h-0">
                <Outlet />
            </div>
        </div>
    );
}

export default Layout;
