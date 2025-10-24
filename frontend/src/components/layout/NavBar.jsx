import Logo from "./Logo";
import NavItem from "./NavItem";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../mini_components/Modal";
import SignIn from "../signin_signup/SignIn";
import SignUp from "../signin_signup/SignUp";
import { updateLoginSatus } from "../../slices/loginSlice";
import { useEffect, useRef, useState } from "react";
import { resetDataLocalStorage } from "@/storage/setLocalStorage";
import { NavLink } from "react-router-dom";

const navBarItems = [
    { to: "/", item: "TRANG CHỦ" },
    { to: "/booking", item: "ĐẶT VÉ" },
];

function NavBar() {
    const dispatch = useDispatch();
    // const ref = useRef();

    const { isLogged, role } = useSelector((state) => state.login);
    const [open, setOpen] = useState(false);
    const boxRef = useRef(null);

    function logout() {
        resetDataLocalStorage("");
        dispatch(updateLoginSatus());
    }

    useEffect(() => {
        if (!boxRef) return;
        function close(e) {
            if (!boxRef.current.contains(e.target)) {
                setOpen(false);
            }
        }

        if (open) {
            document.addEventListener("mousedown", close);
        }

        return function removeListener() {
            document.removeEventListener("mousedown", close);
        };
    }, [open]);

    return (
        <div
            // ref={ref}
            className="w-full h-16 flex flex-row items-center justify-between bg-black text-white z-50 px-gutter lg:px-col-head-1"
        >
            <Logo />
            <div className="flex flex-row items-center justify-end h-full px-[10px]">
                {navBarItems.map((element, index) => (
                    <NavItem key={`nav_item_${index}`} to={element.to}>
                        {element.item}
                    </NavItem>
                ))}
                {isLogged == false ? (
                    <>
                        <Modal
                            button={
                                <Modal.Button
                                    className="h-full hover:bg-white"
                                    id="signin_button"
                                    name="DN"
                                >
                                    <NavItem to={null} checkActive={false}>
                                        ĐĂNG NHẬP
                                    </NavItem>
                                </Modal.Button>
                            }
                            className="rounded-2xl border-2 bg-white "
                        >
                            <SignIn
                                onSuccess={() => {
                                    document
                                        .getElementById("signin_button")
                                        .click();
                                }}
                                onClickLink={() => {
                                    document
                                        .getElementById("signup_button")
                                        .click();
                                }}
                            />
                        </Modal>
                        <Modal
                            // ref={signupRef}
                            button={
                                <Modal.Button
                                    className="h-full hover:bg-white "
                                    id="signup_button"
                                    name="DK"
                                >
                                    <NavItem to={null} checkActive={false}>
                                        ĐĂNG KÝ
                                    </NavItem>
                                </Modal.Button>
                            }
                            className="rounded-2xl border-2 bg-white"
                        >
                            <SignUp
                                onSuccess={() => {
                                    document
                                        .getElementById("signin_button")
                                        .click();
                                }}
                                onClickLink={() => {
                                    document
                                        .getElementById("signin_button")
                                        .click();
                                }}
                            />
                        </Modal>
                    </>
                ) : (
                    <div
                        ref={boxRef}
                        className="relative h-full hover:bg-white"
                    >
                        <div
                            className="h-full p-[10px] cursor-pointer"
                            onClick={() => {
                                setOpen((prev) => !prev);
                            }}
                        >
                            <NavItem checkActive={false}>
                                <div className="w-6 h-6 rounded-full bg-brown"></div>
                            </NavItem>
                        </div>
                        <div
                            className={`absolute bg-black right-0 flex flex-col border-x border-b border-black ${
                                open ? "" : "hidden"
                            }`}
                        >
                            <NavLink
                                to="/tickets"
                                className="px-[10px] py-2 w-full text-nowrap hover:bg-white hover:text-black cursor-pointer"
                                onClick={() => {
                                    setOpen(false);
                                }}
                            >
                                Vé đã đặt
                            </NavLink>
                            {role === "ADMIN" ? (
                                <NavLink
                                    to="/dashboard"
                                    className="px-[10px] py-2 w-full text-nowrap hover:bg-white hover:text-black cursor-pointer"
                                    onClick={() => {
                                        setOpen(false);
                                    }}
                                >
                                    Dashboard
                                </NavLink>
                            ) : null}
                            {(role === "BUS_DRIVER") |
                            (role === "BUS_SUPPORTER") ? (
                                <NavLink
                                    to="/trip_list"
                                    className="px-[10px] py-2 w-full text-nowrap hover:bg-white hover:text-black cursor-pointer"
                                    onClick={() => {
                                        setOpen(false);
                                    }}
                                >
                                    Các chuyến xe
                                </NavLink>
                            ) : null}
                            <div
                                className="px-[10px] py-2 w-full text-nowrap hover:bg-white hover:text-black cursor-pointer"
                                onClick={() => {
                                    logout();
                                    setOpen(false);
                                }}
                            >
                                Đăng xuất
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default NavBar;
