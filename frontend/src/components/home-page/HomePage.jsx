import VietNamMap from "../../assets/VietNamMap";
import Car from "../../assets/Car";
import SearchBar from "../booking-page/SearchBar";

function HomePage() {
    return (
        <div className="w-full h-full py-4 relative">
            <div className="absolute w-full h-full z-0 px-col-head-1 lg:px-col-head-0">
                <VietNamMap className="w-full pt-5 2xl:pt-10 lg:w-[60%]" />
                <div className="absolute flex flex-col z-[-1] h-fit right-gutter bottom-[5%] md:right-col-head-2 md:bottom-[15%] 2xl:bottom-[25%] items-center">
                    <div className="text-brown font-extrabold text-3xl md:text-5xl leading-[1.2] text-center">
                        KHÔNG CHỈ LÀ <br /> MỘT CHUYẾN ĐI
                    </div>
                    <Car className="w-[80%] h-full 2xl:w-full" />
                </div>
            </div>
            <div className="absolute w-full px-padding pt-[clamp(0px,10%,164px)] md:px-col-head-2">
                <SearchBar to={"/booking"} />
            </div>
        </div>
    );
}

export default HomePage;
