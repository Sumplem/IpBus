import { useState } from "react";
import Button from "../mini_components/Button";
import InputField from "../mini_components/InputField";
import axios from "axios";

function SignUp({ onSuccess, onClickLink }) {
    const [err, setErr] = useState();
    function checkRePassword(input) {
        let password = document.getElementById("signup_password")?.value;
        // let repassword = document.getElementById("signup_password")?.value;
        input.value != password
            ? input.setCustomValidity("Mật khẩu nhập lại không khớp!")
            : input.setCustomValidity("");
    }

    function signUp(e) {
        e.preventDefault();
        axios
            .post("auth/register", {
                username: e.target["signup_user_name"].value,
                password: e.target["signup_password"].value,
                name: e.target["name"].value,
                phoneNumber: e.target["phone_number"].value,
            })
            .then(() => {
                // console.log(res);
                onSuccess?.();
            })
            .catch((err) => {
                setErr(err.response?.data || "Có lỗi xảy ra!");
            });
    }

    return (
      <div className="min-h-[50vh] w-col-num-4 px-[20px] py-[10px] flex flex-col content-center bg-white hide-scroll-bar [&::-webkit-scrollbar]:hidden">
        <div className="text-2xl font-bold text-center">Đăng ký</div>
        <form
          onSubmit={(e) => signUp(e)}
          className="h-full flex flex-col content-center justify-center gap-[10px]"
        >
          <div className="flex flex-col gap-[10px]">
            {err && <span className="text-red text-center">{err}</span>}
            <InputField
              type={"email"}
              id="signup_user_name"
              placeholder="Nhập Email"
              labelText="Email"
              title={"Nhập đúng định dạng email"}
              required
            />
            <InputField
              type={"password"}
              id="signup_password"
              placeholder="Nhập mật khẩu"
              labelText="Mật khẩu"
              pattern={
                "(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z0-9@$!%*?&]{8,}"
              }
              title={
                "Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ số và 1 ký tự đặc biệt"
              }
              required
            />
            <InputField
              type={"password"}
              id="re_password"
              placeholder="Nhập lại mật khẩu"
              labelText="Nhập lại mật khẩu"
              pattern={
                "(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z0-9@$!%*?&]{8,}"
              }
              title={
                "Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ số và 1 ký tự đặc biệt"
              }
              required
              onInput={(input) => checkRePassword(input.target)}
            />
            <InputField
              id="name"
              placeholder="Nhập họ và tên"
              labelText="Họ và tên"
              required
            />
            <InputField
              type={"tel"}
              id="phone_number"
              placeholder="Nhập số điện thoại"
              labelText="Số điện thoại"
              pattern={"[0-9]{10}"}
              title={"Số điện thoại phải có 10 chữ số"}
              required
            />
          </div>
          <div className="flex flex-col flex-wrap gap-2 content-center justify-center items-center">
            <Button type="submit" className="p-[10px] w-fit" color="brown">
              Đăng ký
            </Button>
            <a
              onClick={onClickLink}
              href="#"
              className="text-red text-sm hover:underline cursor-pointer"
            >
              Đã có tài khoản? Đăng nhập ngay
            </a>
          </div>
        </form>
      </div>
    );
}

export default SignUp;
