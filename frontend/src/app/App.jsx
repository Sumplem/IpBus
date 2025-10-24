import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import HomePage from "../components/home-page/HomePage";
import BookingPage from "../components/booking-page/BookingPage";
import DashboardLayout from "../components/layout/DashboardLayout";
import BusRoutePage from "../components/dashboard/bus-route/BusRoutePage";
import { APIProvider } from "@vis.gl/react-google-maps";
import ConfirmDialog from "../components/mini_components/ConfirmDialog";
import AlertDialog from "../components/mini_components/AlertDialog";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BusPage from "@/components/dashboard/bus/BusPage";
import UserPage from "@/components/dashboard/user/UserPage";
import TripCreationPage from "@/components/dashboard/trip-creation/TripCreationPage";
import BookingDetail from "@/components/booking-page/BookingDetail";
import BookingConfirm from "@/components/booking-page/BookingConfirm";
import BookedTripsPage from "@/components/booking-page/BookedTripsPage";
import CheckInList from "@/components/checkin-page/CheckInList";
import CheckInPage from "@/components/checkin-page/CheckInPage";

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const queryClient = new QueryClient();

function App() {
    return (
        <APIProvider apiKey={apiKey}>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Layout />}>
                            <Route index element={<HomePage />} />
                            <Route path="booking" element={<BookingPage />} />
                            <Route
                                path="booking/:id"
                                element={<BookingDetail />}
                            />
                            <Route
                                path="booking/confirm"
                                element={<BookingConfirm />}
                            />
                            <Route
                                path="tickets"
                                element={<BookedTripsPage />}
                            />
                            <Route
                                path="trip_list"
                                element={<CheckInList />}
                            />
                            <Route
                                path="check_in/:id"
                                element={<CheckInPage />}
                            />
                            <Route
                                path="dashboard"
                                element={<DashboardLayout />}
                            >
                                <Route index element={<BusRoutePage />} />
                                <Route path="bus" element={<BusPage />} />
                                <Route path="user" element={<UserPage />} />
                                <Route
                                    path="ticket"
                                    element={<TripCreationPage />}
                                />
                            </Route>
                        </Route>
                    </Routes>
                </BrowserRouter>
            </QueryClientProvider>
            <ConfirmDialog />
            <AlertDialog />
        </APIProvider>
    );
}

export default App;
