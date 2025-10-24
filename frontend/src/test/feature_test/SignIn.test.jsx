import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import { describe, expect, it, vi } from "vitest";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import loginSlice from "../../slices/loginSlice";
import SignIn from "@/components/signin_signup/SignIn";

// Mock localStorage helpers
vi.mock("../../storage/setLocalStorage", async () => {
    const actual = await vi.importActual("../../storage/setLocalStorage");
    return {
        ...actual,
        setTokenLocalStorage: vi.fn(),
        setTokenTypeLocalStorage: vi.fn(),
        setRoleLocalStorage: vi.fn(),
        setIsLoggedLocalStorage: vi.fn(),
    };
});

// Mock axios
vi.mock("axios");

describe("SignIn feature test", () => {
    it("đăng nhập thành công gọi đúng các hàm và onSuccess", async () => {
        const onSuccess = vi.fn();

        axios.post.mockResolvedValue({
            data: {
                token: "test-token",
                tokenType: "Bearer",
                role: "USER",
            },
        });

        const store = configureStore({
            reducer: { login: loginSlice },
        });

        render(
            <Provider store={store}>
                <SignIn onSuccess={onSuccess} />
            </Provider>
        );

        // Điền email + password
        fireEvent.change(screen.getByLabelText(/Email/i), {
            target: { value: "test@example.com" },
        });
        fireEvent.change(screen.getByLabelText(/Mật khẩu/i), {
            target: { value: "Password@123" },
        });

        fireEvent.click(screen.getByRole("button", { name: "Đăng nhập" }));

        await waitFor(() => {
            // Kiểm tra API được gọi đúng
            expect(axios.post).toHaveBeenCalledWith("auth/login", {
                username: "test@example.com",
                password: "Password@123",
            });
        });

        // Kiểm tra localStorage và callback được gọi
        const {
            setTokenLocalStorage,
            setTokenTypeLocalStorage,
            setRoleLocalStorage,
            setIsLoggedLocalStorage,
        } = await import("../../storage/setLocalStorage");

        expect(setTokenLocalStorage).toHaveBeenCalledWith("test-token");
        expect(setTokenTypeLocalStorage).toHaveBeenCalledWith("Bearer");
        expect(setRoleLocalStorage).toHaveBeenCalledWith("USER");
        expect(setIsLoggedLocalStorage).toHaveBeenCalledWith(true);
        expect(onSuccess).toHaveBeenCalled();
    });
});
