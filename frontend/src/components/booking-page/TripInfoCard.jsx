function TripInfoCard({
    from,
    to,
    fromTime,
    toTime,
    travelTime,
    busInfo,
    price,
    state,
    buttons = [],
}) {
    return (
        <div className="flex flex-col gap-3 text-black border-2 border-black rounded-[20px] p-5 hover:border-red">
            <div className="flex flex-row w-full justify-center items-center gap-2">
                <div className="flex flex-col items-center">
                    <div className="text-green font-bold">{from}</div>
                    <div>{fromTime}</div>
                </div>
                <div className="text-red border-b-2 border-black border-dashed text-center flex flex-grow justify-center">
                    {travelTime}
                </div>
                <div className="flex flex-col items-center">
                    <div className="text-green font-bold">{to}</div>
                    <div>{toTime}</div>
                </div>
            </div>
            <div className="flex flex-row gap-4 w-full justify-between items-center [&>*]:w-full">
                {busInfo}
                {state}
                <div className="flex flex-row gap-4 items-center justify-end">
                    <div className="text-red font-bold italic text-lg">
                        {`${price} đ`}
                    </div>
                    {buttons}
                </div>
            </div>
        </div>
    );
}

export default TripInfoCard;
