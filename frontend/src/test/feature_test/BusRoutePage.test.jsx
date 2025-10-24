import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import BusRoutePage from "@/components/dashboard/bus-route/BusRoutePage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router } from "react-router-dom";

vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: vi.fn(() => vi.fn()),
        useLocation: vi.fn(() => ({ pathname: "/bus-route" })),
    };
});

const queryClient = new QueryClient();

describe("BusRoutePage feature test", () => {
    it("navigates between tabs", () => {
        render(
            <QueryClientProvider client={queryClient}>
                <Router>
                    <BusRoutePage />
                </Router>
            </QueryClientProvider>
        );

        // Check if "Tổng quan" tab is rendered and active by default
        const overviewTab = screen.getByText("Tổng quan");
        expect(overviewTab).toBeInTheDocument();
        expect(overviewTab).toHaveClass("active");

        // Click on "Điểm đón" tab
        const pickupTab = screen.getByText("Điểm đón");
        fireEvent.click(pickupTab);

        // Check if "Điểm đón" tab is active
        expect(pickupTab).toHaveClass("active");

        // Check if the corresponding content is displayed
        expect(screen.getByText(/pickup_location_map/i)).toBeInTheDocument();
    });
});
