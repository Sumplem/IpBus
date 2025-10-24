import { format } from "date-fns";
import LoadingAndErrorPageHandler from "../mini_components/LoadingAndErrorPageHandler";
import { Link } from "react-router-dom";
import TripInfoCard from "../booking-page/TripInfoCard";
import { parse } from "iso8601-duration";
import { getModerateList } from "@/api/trip";
import { useQuery } from "@tanstack/react-query";

function CheckInList() {
    const {
        data: trips = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["checkinTrips"],
        queryFn: getModerateList,
    });

    return (
        <div className="px-gutter md:px-col-head-2 w-full flex flex-col gap-5 py-4 min-h-0 overflow-scroll hide-scroll-bar [&::-webkit-scrollbar]:hidden">
            <LoadingAndErrorPageHandler isLoading={isLoading} isError={isError}>
                <div className="flex flex-col gap-[10px]">
                    {trips.length !== 0 ? (
                        trips.map((trip, index) => {
                            const travelTime = parse(trip.travelTime);
                            return (
                                <Link key={index} to={`/check_in/${trip.id}`}>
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
                                                    {`Biển số ${trip.busPlateNumber}`}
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
export default CheckInList;
