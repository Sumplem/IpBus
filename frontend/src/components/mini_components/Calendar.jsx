import React, { useEffect, useState } from "react";
import {
    DayPicker,
    getDefaultClassNames,
    defaultLocale,
} from "react-day-picker";
import "react-day-picker/style.css";

function Calendar({ onChange }) {
    const [selected, setSelected] = useState();
    const defaultClassNames = getDefaultClassNames();

    useEffect(() => {
        // onChange?.call(selected.from, selected.to);
        if (typeof onChange === "function") {
            onChange(selected);
        }
    }, [selected]);

    return (
        <DayPicker
            showOutsideDays
            captionLayout="dropdown"
            mode="range"
            // disabled={{ before: new Date() }}
            selected={selected}
            onSelect={setSelected}
            locale={{
                localize: {
                    ...defaultLocale.localize,
                    day: (day) => (day == 0 ? "CN" : `T${day + 1}`),
                    month: (month) => `Tháng ${month + 1}`,
                },
            }}
            classNames={{
                root: `text-sm p-[10px]`,
                today: "text-red",
                selected: `text-white bg-green`,
                month_grid: `table-fixed w-full border-separate border-spacing-y-1`,
                day_button: "w-full",
                weekday: "w-full",
                range_start: "rounded-l-full",
                range_end: "rounded-r-full",
                range_middle: "",
                dropdowns: `${defaultClassNames.dropdowns}`,
                dropdown_root: `${defaultClassNames.dropdown_root} p-1 m-1 border border-red rounded-md `,
                dropdown: `inline p-1 border border-red opacity-0 absolute z-10 text-sm`,
                nav: `${defaultClassNames.nav} my-2`,
            }}
        />
    );
}

export default Calendar;
