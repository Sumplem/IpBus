import { getBookedTickets } from "@/api/ticket";
import { useMutation } from "@tanstack/react-query";
import LoadingAndErrorPageHandler from "../mini_components/LoadingAndErrorPageHandler";
import TripInfoCard from "./TripInfoCard";
import { format } from "date-fns";
import { parse } from "iso8601-duration";
import Button from "../mini_components/Button";
import { useEffect, useState } from "react";
import { refund } from "@/api/booking";
import { showConfirm } from "../mini_components/ConfirmDialog";

function BookedTripsPage() {
    const [data, setData] = useState([]);
    const [errorMess, setErrorMess] = useState(null);

    const { mutate, isPending, isError } = useMutation({
        mutationKey: ["bookedtrips"],
        mutationFn: getBookedTickets,
        onSuccess: (res) => {
            setData(res.map((e) => ({ ...e, isLoading: false })));
        },
        onError: (err) => {
            setErrorMess(err.response?.data);
        },
    });
    useEffect(() => {
        mutate();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleRefund = async (ticketId) => {
        if (!(await showConfirm("Bạn muốn hủy vé xe này?"))) return;
        setData((prev) =>
            prev.map((e) => {
                if (e.id !== ticketId) return e;
                return { ...e, isLoading: true };
            })
        );
        refund(ticketId)
            .then((res) => {
                setData((prev) => {
                    const index = prev.findIndex((e) => e.id === res.id);
                    if (index === -1) return prev;
                    const newData = [...prev];
                    newData.splice(index, 1, res);
                    return newData;
                });
            })
            .catch((err) => console.log(err));
    };

    return (
        <LoadingAndErrorPageHandler
            isLoading={isPending}
            isError={isError}
            errorMessage={errorMess}
        >
            <div className="px-padding md:px-col-head-2 flex flex-col w-full h-full gap-[10px] py-4 min-h-0 overflow-scroll hide-scroll-bar [&::-webkit-scrollbar]:hidden">
                {data.length !== 0
                    ? data.map((ticket, index) => {
                          const travelTime = parse(ticket.trip.travelTime);
                          return (
                              <div
                                  key={`ticket_${index}`}
                                  className={`${
                                      ticket.state == "CANCEL"
                                          ? "pointer-events-none opacity-70"
                                          : ""
                                  }`}
                              >
                                  <TripInfoCard
                                      from={ticket.trip.startLocation.name}
                                      to={ticket.trip.endLocation.name}
                                      fromTime={format(
                                          ticket.trip.startTime,
                                          "HH:mm a dd/MM/yyyy"
                                      )}
                                      toTime={format(
                                          ticket.trip.endTime,
                                          "HH:mm a dd/MM/yyyy"
                                      )}
                                      travelTime={`${travelTime.hours}H:${travelTime.minutes}M`}
                                      price={ticket.price}
                                      busInfo={
                                          <div className="flex flex-row gap-4">
                                              <div>
                                                  {ticket.trip.busTypeName}
                                              </div>
                                              <div>{`${ticket.seats.length} ghế`}</div>
                                          </div>
                                      }
                                      state={
                                          ticket.state == "CANCEL" ? (
                                              <div className="text-red text-center">
                                                  ĐÃ HỦY
                                              </div>
                                          ) : null
                                      }
                                      buttons={[
                                          ticket.state == "PAID" ? (
                                              <Button
                                                  key={`cancle_button`}
                                                  color="red"
                                                  onClick={() =>
                                                      handleRefund(ticket.id)
                                                  }
                                                  loading={ticket.isLoading}
                                              >
                                                  Hủy vé
                                              </Button>
                                          ) : null,
                                      ]}
                                  />
                              </div>
                          );
                      })
                    : ""}
            </div>
        </LoadingAndErrorPageHandler>
    );
}
export default BookedTripsPage;
