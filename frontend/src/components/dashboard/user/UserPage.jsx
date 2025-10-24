import CollapseBox from "@/components/mini_components/CollapseBox";
import UserPageProvider from "./UserPageProvider";
import UserList from "./UserList";
import Tabs from "@/components/mini_components/Tabs";
import UserAddForm from "./UserAddForm";

function UserPage() {
    return (
        <UserPageProvider>
            <div className="flex flex-row flex-1 gap-gutter">
                <div className="flex flex-col flex-initial w-col-num-4 gap-[20px]">
                    <div className="h-full flex-shrink min-h-0">
                        <UserList />
                    </div>
                    <CollapseBox buttonText="Thêm người dùng">
                        <UserAddForm />
                    </CollapseBox>
                </div>
                <Tabs className="flex flex-col w-col-num-7 2xl:w-col-num-8">
                    <Tabs.Button>Thông tin</Tabs.Button>
                    <Tabs.Content></Tabs.Content>
                </Tabs>
            </div>
        </UserPageProvider>
    );
}

export default UserPage;
