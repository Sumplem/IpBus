import Button from "../mini_components/Button";
import InputField from "../mini_components/InputField";
import axios from "axios";
import { useDispatch } from "react-redux";
import { updateLoginSatus } from "../../slices/loginSlice";
import {
    setIsLoggedLocalStorage,
    setRoleLocalStorage,
    setTokenLocalStorage,
    setTokenTypeLocalStorage,
} from "../../storage/setLocalStorage";
import { useState } from "react";

function SignIn({ onSuccess, onClickLink }) {
    const [err, setErr] = useState();
    const dispatch = useDispatch();
    function login(e) {
        e.preventDefault();
        const formData = new FormData(e.target);

        axios
            .post("auth/login", {
                username: formData.get("signin_user_name"),
                password: formData.get("signin_password"),
            })
            .then((res) => {
                setTokenLocalStorage(res.data["token"]);
                setTokenTypeLocalStorage(res.data["tokenType"]);
                setRoleLocalStorage(res.data["role"]);
                setIsLoggedLocalStorage(true);
                dispatch(updateLoginSatus());
                onSuccess?.();
            })
            .catch((e) => {
                if (e.status === 403) {
                    setErr("Tài khoản đã bị khóa!");
                } else {
                    setErr("Sai tài khoản hoặc mật khẩu");
                }
            });
    }

    return (
        <div className="min-h-[50vh] w-col-num-4 px-[20px] py-[10px] flex flex-col content-center justify-around bg-white hide-scroll-bar [&::-webkit-scrollbar]:hidden">
            <div className="text-2xl font-bold text-center">Đăng nhập</div>
            <form
                className="h-full flex flex-col content-center justify-center gap-[50px]"
                onSubmit={(e) => login(e)}
            >
                <div className="flex flex-col gap-[10px]">
                    {err && <span className="text-red text-center">{err}</span>}
                    <InputField
                        id="signin_user_name"
                        placeholder="Nhập Email"
                        labelText="Email"
                        required
                    />
                    <InputField
                        type={"password"}
                        id="signin_password"
                        placeholder="Nhập mật khẩu"
                        labelText="Mật khẩu"
                        required
                    />
                </div>
                <div className="flex flex-col flex-wrap gap-2 content-center justify-center items-center">
                    <Button type="submit" className="p-[10px]" color="brown">
                        Đăng nhập
                    </Button>
                    <a
                        onClick={onClickLink}
                        className="text-red text-sm hover:underline cursor-pointer"
                    >
                        Chưa có tài khoản? Đăng ký ngay
                    </a>
                </div>
            </form>
        </div>
    );
}

export default SignIn;
