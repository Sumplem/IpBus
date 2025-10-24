import { Link, useSearchParams } from "react-router-dom";
import SearchBar from "./SearchBar";
import TripInfoCard from "./TripInfoCard";
import { format } from "date-fns";
import { parse } from "iso8601-duration";
import PageNavigator from "./PageNavigator";
import { useQuery } from "@tanstack/react-query";
import { searchTrip } from "@/api/trip";
import LoadingAndErrorPageHandler from "../mini_components/LoadingAndErrorPageHandler";

function BookingPage() {
    const [params] = useSearchParams();

    const startLocation = params.get("start-location");
    const endLocation = params.get("end-location");
    const dateStart = params.get("date-start");
    const dateEnd = params.get("date-end");
    const time = params.get("time");
    const page = params.get("page") ?? 0;

    const { data, isLoading, isError } = useQuery({
        queryKey: [
            "searchTrips",
            startLocation,
            endLocation,
            dateStart,
            dateEnd,
            time,
            page,
        ],
        queryFn: () =>
            searchTrip(
                startLocation,
                endLocation,
                dateStart,
                dateEnd,
                time,
                page
            ),
    });

    const trips = data?.content ?? [];
    const pageData = data?.page ?? null;

    return (
        <div className="px-gutter md:px-col-head-2 w-full flex flex-col gap-5 py-4 min-h-0 overflow-scroll hide-scroll-bar [&::-webkit-scrollbar]:hidden">
            <SearchBar />
            {pageData !== null ? (
                <PageNavigator
                    currentPage={pageData.number}
                    totalPage={pageData.totalPages}
                />
            ) : null}
            <LoadingAndErrorPageHandler isLoading={isLoading} isError={isError}>
                <div className="flex flex-col gap-[10px]">
                    {trips.length !== 0 ? (
                        trips.map((trip, index) => {
                            const travelTime = parse(trip.travelTime);
                            return (
                                <Link key={index} to={`${trip.id}`}>
                                    <TripInfoCard
                                        from={trip.startLocation.name}
                                        to={trip.endLocation.name}
                                        fromTime={format(
                                            trip.startTime,
                                            "HH:mm a dd/MM/yyyy"
                                        )}
                                        toTime={format(
                                            trip.endTime,
                                            "HH:mm a dd/MM/yyyy"
                                        )}
                                        travelTime={`${travelTime.hours}H:${travelTime.minutes}M`}
                                        price={trip.price}
                                        busInfo={
                                            <div className="flex flex-row gap-4">
                                                <div>{trip.busTypeName}</div>
                                                <div>
                                                    {`${trip.numAvailableSeat} chỗ trống`}
                                                </div>
                                            </div>
                                        }
                                    />
                                </Link>
                            );
                        })
                    ) : (
                        <div className="w=full flex justify-center">
                            Không có vé xe bạn đang tìm
                        </div>
                    )}
                </div>
            </LoadingAndErrorPageHandler>
        </div>
    );
}

export default BookingPage;
