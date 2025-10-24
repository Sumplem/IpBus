import Tabs from "../../mini_components/Tabs";
import CollapseBox from "../../mini_components/CollapseBox";
import BusPageProvider from "./BusPageProvider";
import BusList from "./BusList";
import BusAddForm from "./BusAddForm";
import BusMapView from "./BusMapView";
function BusPage() {
    return (
        <BusPageProvider>
            <div className="flex flex-row flex-1 gap-gutter">
                <div className="flex flex-col flex-initial w-col-num-4 gap-[20px]">
                    <div className="h-full flex-shrink min-h-0">
                        <BusList />
                    </div>
                    <CollapseBox buttonText="Thêm xe">
                        <BusAddForm />
                    </CollapseBox>
                </div>
                <Tabs className="flex flex-col w-col-num-7 2xl:w-col-num-8">
                    <Tabs.Button>Vị trí</Tabs.Button>
                    <Tabs.Button>Thông tin</Tabs.Button>

                    <Tabs.Content>
                        <BusMapView mapId="bus_map_view" />
                    </Tabs.Content>
                    <Tabs.Content></Tabs.Content>
                </Tabs>
            </div>
        </BusPageProvider>
    );
}

export default BusPage;
