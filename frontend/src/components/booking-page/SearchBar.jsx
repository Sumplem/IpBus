import { format } from "date-fns";
import { useState } from "react";
import Button from "../mini_components/Button";
import Caldendar from "../mini_components/Calendar";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useQuery } from "@tanstack/react-query";
import { getMainLocations } from "@/api/busRoute";
import Dropdown from "@/components/mini_components/Dropdown";

function SearchBar({ to }) {
    const [date, setDate] = useState();
    const navigate = useNavigate();
    const [, setParams] = useSearchParams();

    const { data = [] } = useQuery({
        queryKey: ["mainLocations"],
        queryFn: getMainLocations,
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        to
            ? navigate(
                  `${to}?start-location=${
                      event.target["start_location"].value ?? ""
                  }&end-location=${
                      event.target["end_location"].value ?? ""
                  }&date-start=${
                      date ? format(date.from, "yyyy-MM-dd") : ""
                  }&date-end=${date ? format(date.to, "yyyy-MM-dd") : ""}`
              )
            : setParams({
                  "start-location": event.target["start_location"].value,
                  "end-location": event.target["end_location"].value,
                  "date-start": date ? format(date.from, "yyyy-MM-dd") : "",
                  "date-end": date ? format(date.to, "yyyy-MM-dd") : "",
              });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col lg:flex-row gap-gutter items-center"
        >
            <Dropdown className="w-full lg:w-col-num-3" name="start_location">
                <Dropdown.Button placeholder="Điểm đón" />
                <Dropdown.List className="max-h-40">
                    <Dropdown.Item
                        key={`mainLocation_${location.id}`}
                        value={null}
                    >
                        Xóa
                    </Dropdown.Item>
                    {data.map((location) => (
                        <Dropdown.Item
                            key={`mainLocation_${location.id}`}
                            value={location.id}
                            discribeValue={location.name}
                        >
                            {location.name}
                        </Dropdown.Item>
                    ))}
                </Dropdown.List>
            </Dropdown>
            <Dropdown className="w-full lg:w-col-num-3" name="end_location">
                <Dropdown.Button placeholder="Điểm đưa" />
                <Dropdown.List className="max-h-40">
                    <Dropdown.Item
                        key={`mainLocation_${location.id}`}
                        value={null}
                    >
                        Xóa
                    </Dropdown.Item>
                    {data.map((location) => (
                        <Dropdown.Item
                            key={`mainLocation_${location.id}`}
                            value={location.id}
                            discribeValue={location.name}
                        >
                            {location.name}
                        </Dropdown.Item>
                    ))}
                </Dropdown.List>
            </Dropdown>
            <Dropdown className="w-full lg:w-col-num-3" name="date">
                <Dropdown.Button placeholder="Ngày">Ngày</Dropdown.Button>
                <Dropdown.Content
                    value={
                        date &&
                        `${format(date.from, "dd/MM/yyyy")} - ${format(
                            date.to,
                            "dd/MM/yyyy"
                        )}`
                    }
                >
                    <Caldendar
                        onChange={(e) => {
                            setDate(e);
                        }}
                    />
                </Dropdown.Content>
            </Dropdown>
            {/* <Dropdown className="w-col-num-2" name="startTime">
                <Dropdown.Button placeholder="Giờ">Giờ bắt đầu</Dropdown.Button>
                <Dropdown.List></Dropdown.List>
            </Dropdown> */}
            <Button
                type="submit"
                color="brown"
                className={"w-col-num-1 bg-white"}
            >
                <div className="flex flex-row gap-1">
                    {/* <div>Tìm</div> */}
                    <Icon icon="ic:baseline-search" width="24" height="24" />
                </div>
            </Button>
        </form>
    );
}

export default SearchBar;
