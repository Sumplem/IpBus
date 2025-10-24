import Tabs from "../mini_components/Tabs";
import CheckTicket from "./CheckTicket";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getCustomers } from "@/api/ticket";
import CustomerList from "./CustomerList";

function CheckInPage() {
    const { id } = useParams();

    const {
        data: customers = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["customers"],
        queryFn: () => getCustomers(id),
    });

    return (
        <div className="px-gutter md:px-col-head-2 w-full flex flex-col gap-5 py-4 min-h-0 overflow-scroll hide-scroll-bar [&::-webkit-scrollbar]:hidden">
            <Tabs className="w-full h-fit">
                <Tabs.Button right>Kiểm vé</Tabs.Button>
                <Tabs.Content className="h-col-num-4">
                    <CheckTicket />
                </Tabs.Content>
            </Tabs>
            <div className="flex flex-col w-full h-full items-center gap-[10px] min-h-col-num-4">
                <div className="text-xl font-bold">Danh sách khách hàng</div>
                <Tabs className="w-full h-full">
                    <Tabs.Button>Tất cả</Tabs.Button>
                    <Tabs.Button>Đã kiểm</Tabs.Button>
                    <Tabs.Content className="w-full">
                        <CustomerList
                            data={customers}
                            isLoading={isLoading}
                            isError={isError}
                            prefixkey="customer_full"
                        />
                    </Tabs.Content>
                    <Tabs.Content className="w-full">
                        <CustomerList
                            data={customers.filter(
                                (e) => e.state === "CHECKIN"
                            )}
                            isLoading={isLoading}
                            isError={isError}
                            prefixkey="customer_checkin"
                        />
                    </Tabs.Content>
                </Tabs>
            </div>
        </div>
    );
}

export default CheckInPage;
