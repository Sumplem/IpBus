import Tabs from "../../mini_components/Tabs";
import CollapseBox from "../../mini_components/CollapseBox";
import BusRouteList from "./BusRouteList";
import BusRouteAddForm from "./BusRouteAddForm";
import BusRouteLocationView from "./BusRouteLocationView";
import BusRouteMapOverview from "./BusRouteMapOverview";
import BusRouteSchedule from "./BusRouteSchedule";
import BusRouteMainLocation from "./BusRouteMainLocation";
import BusRoutePageProvider from "./BusRoutePageProvider";

function BusRoutePage() {
    return (
        <BusRoutePageProvider>
            <div className="flex flex-row flex-1 gap-gutter">
                <div className="flex flex-col h-full w-col-num-4 min-h-0 gap-[20px]">
                    <div className="h-full flex-shrink min-h-0">
                        <BusRouteList />
                    </div>
                    <CollapseBox buttonText="Thêm chuyến xe">
                        <BusRouteAddForm />
                    </CollapseBox>
                </div>
                <Tabs className="flex flex-col w-col-num-7 2xl:w-col-num-8">
                    <Tabs.Button>Tổng quan</Tabs.Button>
                    <Tabs.Button>Điểm đón</Tabs.Button>
                    <Tabs.Button>Điểm đưa</Tabs.Button>
                    <Tabs.Button>Lịch</Tabs.Button>
                    <Tabs.Button right>Địa điểm</Tabs.Button>

                    <Tabs.Content>
                        <BusRouteMapOverview mapId="overview_map" />
                    </Tabs.Content>
                    <Tabs.Content>
                        <BusRouteLocationView
                            mapId="pickup_location_map"
                            isPickupLocation
                        />
                    </Tabs.Content>
                    <Tabs.Content>
                        <BusRouteLocationView mapId="dropoff_location_map" />
                    </Tabs.Content>
                    <Tabs.Content>
                        <BusRouteSchedule />
                    </Tabs.Content>
                    <Tabs.Content>
                        <BusRouteMainLocation mapId="main_location_map" />
                    </Tabs.Content>
                </Tabs>
            </div>
        </BusRoutePageProvider>
    );
}

export default BusRoutePage;
