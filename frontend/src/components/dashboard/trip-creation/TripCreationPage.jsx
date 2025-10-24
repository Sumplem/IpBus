import Tabs from "../../mini_components/Tabs";
import BusRouteSelectingList from "./BusRouteSelectingList";
import PlandedTripsView from "./PlandedTripsView";
// import CollapseBox from "../../mini_components/CollapseBox";
import TripCreationPageProvider from "./TripCreationPageProvider";
function TripCreationPage() {
    return (
        <TripCreationPageProvider>
            <div className="flex flex-row flex-1 gap-gutter">
                <div className="flex flex-col flex-initial w-col-num-4 gap-[20px]">
                    <BusRouteSelectingList />
                    {/* <CollapseBox buttonText="Thêm xe">
                        <BusAddForm />
                    </CollapseBox> */}
                </div>
                <Tabs className="flex flex-col w-col-num-7 2xl:w-col-num-8">
                    <Tabs.Button>Các chuyến được tạo</Tabs.Button>

                    <Tabs.Content>
                        <PlandedTripsView />
                    </Tabs.Content>
                </Tabs>
            </div>
        </TripCreationPageProvider>
    );
}

export default TripCreationPage;
