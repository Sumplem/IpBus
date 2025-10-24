import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import BookingPage from "@/components/booking-page/BookingPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router } from "react-router-dom";
import { searchTrip } from "@/api/trip";

vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: vi.fn(() => vi.fn()),
        useLocation: vi.fn(() => ({ pathname: "/booking" })),
    };
});

vi.mock("@/api/trip");

const queryClient = new QueryClient();

describe("BookingPage feature test", () => {
    it("searches for trips and displays results", async () => {
        searchTrip.mockResolvedValue({
            content: [
                {
                    id: 1,
                    startLocation: { name: "Hà Nội" },
                    endLocation: { name: "Hồ Chí Minh" },
                    startTime: "2023-10-01T08:00:00Z",
                    endTime: "2023-10-01T20:00:00Z",
                    travelTime: "PT12H",
                    price: 500000,
                    busTypeName: "Giường nằm",
                    numAvailableSeat: 10,
                },
            ],
            page: { number: 0, totalPages: 1 },
        });

        render(
            <QueryClientProvider client={queryClient}>
                <Router>
                    <BookingPage />
                </Router>
            </QueryClientProvider>
        );

        // Simulate filling out the search form
        fireEvent.change(screen.getByLabelText(/Điểm đi/i), {
            target: { value: "Hà Nội" },
        });
        fireEvent.change(screen.getByLabelText(/Điểm đến/i), {
            target: { value: "Hồ Chí Minh" },
        });

        // Submit the search form
        fireEvent.click(screen.getByRole("button", { name: /Tìm kiếm/i }));

        // Wait for results to be displayed
        await waitFor(() => {
            expect(screen.getByText(/Hà Nội/i)).toBeInTheDocument();
            expect(screen.getByText(/Hồ Chí Minh/i)).toBeInTheDocument();
        });
    });
});
