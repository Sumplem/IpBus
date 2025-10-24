import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import UserPage from "@/components/dashboard/user/UserPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router } from "react-router-dom";

vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: vi.fn(() => vi.fn()),
        useLocation: vi.fn(() => ({ pathname: "/user" })),
    };
});

const queryClient = new QueryClient();

describe("UserPage feature test", () => {
    it("renders UserPage and interacts with 'Thêm người dùng' form", () => {
        render(
            <QueryClientProvider client={queryClient}>
                <Router>
                    <UserPage />
                </Router>
            </QueryClientProvider>
        );

        // Check if "Thêm người dùng" button is rendered
        const addUserButton = screen.getByText("Thêm người dùng");
        expect(addUserButton).toBeInTheDocument();

        // Click "Thêm người dùng" button to open the form
        fireEvent.click(addUserButton);

        // Check if the form is displayed
        const form = screen.getByRole("form");
        expect(form).toBeInTheDocument();

        // Simulate filling out the form
        fireEvent.change(screen.getByLabelText(/Tên người dùng/i), {
            target: { value: "Test User" },
        });
        fireEvent.change(screen.getByLabelText(/Email/i), {
            target: { value: "testuser@example.com" },
        });

        // Submit the form
        fireEvent.click(screen.getByRole("button", { name: /Lưu/i }));

        // Add assertions for expected behavior after form submission
        // Example: Check if a success message is displayed
        expect(
            screen.getByText(/Người dùng đã được thêm/i)
        ).toBeInTheDocument();
    });
});
