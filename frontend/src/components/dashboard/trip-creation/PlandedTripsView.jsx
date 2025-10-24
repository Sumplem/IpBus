import DashBoardList, {
    DashBoardListItem,
} from "@/components/mini_components/DashBoardList";
import { useTripCreationContext } from "./TripCreationPageProvider";
import { format } from "date-fns";
import { parse } from "iso8601-duration";

function PlandedTripsView() {
    const { plandedTrips } = useTripCreationContext();

    return (
        <DashBoardList>
            {plandedTrips.map((trip, index) => {
                const travelTime = parse(trip.travelTime);

                return (
                    <DashBoardListItem
                        key={`planded_trip_${index}`}
                        className="group"
                    >
                        <div className="flex flex-col w-full gap-[10px]">
                            <div className="flex flex-row w-full justify-between items-center gap-1">
                                <div className="flex flex-col items-center">
                                    <div>{trip.startLocation.name}</div>
                                    <div>
                                        {format(
                                            new Date(trip.startTime),
                                            "HH:mm a dd/MM/yyyy"
                                        )}
                                    </div>
                                </div>
                                <div className="flex border-black border-b flex-grow items-center justify-center group-hover:border-white">
                                    {`${travelTime.hours}H:${travelTime.minutes}M`}
                                </div>
                                <div className="flex flex-col items-center">
                                    <div>{trip.endLocation.name}</div>
                                    <div>
                                        {format(
                                            new Date(trip.endTime),
                                            "HH:mm a dd/MM/yyyy"
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-row justify-between">
                                <div className="flex flex-row gap-4">
                                    <div>{trip.busTypeName}</div>
                                    <div>{trip.busTypeCapacity} chỗ</div>
                                </div>
                                <div>{trip.busPlateNumber}</div>
                            </div>
                            <div className="flex flex-wrap justify-between gap-4">
                                <div>{`Tài xế: ${trip.busDriverName}`}</div>
                                <div>{`Phụ xe: ${trip.busSupporterName}`}</div>
                            </div>
                        </div>
                    </DashBoardListItem>
                );
            })}
        </DashBoardList>
    );
}

export default PlandedTripsView;
