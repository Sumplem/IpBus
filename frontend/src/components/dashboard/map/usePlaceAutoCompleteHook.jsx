import { useMapsLibrary } from "@vis.gl/react-google-maps";
import { useEffect, useRef, useState } from "react";

function usePlaceAutoCompleteHook(onPlaceSelect) {
    const [placeAutocomplete, setPlaceAutocomplete] = useState(null);
    const placeLibrary = useMapsLibrary("places");
    const inputRef = useRef(null);

    useEffect(() => {
        if (!placeLibrary || !inputRef.current) return;

        const options = {
            fields: ["geometry.location", "name", "formatted_address"],
        };

        setPlaceAutocomplete(
            new placeLibrary.Autocomplete(inputRef.current, options)
        );

        const handleKeyDown = (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                const downArrowEvent = new KeyboardEvent("keydown", {
                    key: "ArrowDown",
                    keyCode: 40,
                    which: 40,
                });

                inputRef.current.dispatchEvent(downArrowEvent);
            }
        };

        const inputEl = inputRef.current;
        inputEl.addEventListener("keydown", handleKeyDown);
        return () => {
            inputEl.removeEventListener("keydown", handleKeyDown);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [placeLibrary, inputRef.current]);

    useEffect(() => {
        if (!placeAutocomplete || !onPlaceSelect) return;

        const listener = placeAutocomplete.addListener("place_changed", () => {
            onPlaceSelect(placeAutocomplete.getPlace());
        });
        return () => listener.remove();
    }, [onPlaceSelect, placeAutocomplete]);

    return inputRef;
}

export default usePlaceAutoCompleteHook;
