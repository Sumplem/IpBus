import DashBoardList, {
    DashBoardListItem,
} from "../mini_components/DashBoardList";
import LoadingAndErrorPageHandler from "../mini_components/LoadingAndErrorPageHandler";

const states = {
    PAID: <div className="text-red">Chưa đón</div>,
    CHECKIN: <div className="text-green">Đã đón</div>,
};

function CustomerList({ data = [], isLoading, isError, prefixkey = "" }) {
    return (
        <LoadingAndErrorPageHandler
            iconSize={24}
            isLoading={isLoading}
            isError={isError}
        >
            <DashBoardList>
                {data.map((e, index) => (
                    <DashBoardListItem key={`${prefixkey}_${index}`}>
                        <div className="flex flex-row justify-between">
                            <div>{e.name}</div>
                            {states[e.state]}
                        </div>
                    </DashBoardListItem>
                ))}
            </DashBoardList>
        </LoadingAndErrorPageHandler>
    );
}
export default CustomerList;
