import { Pin } from "@vis.gl/react-google-maps";

export function AddPin() {
    return (
        <Pin
            background="#555932"
            glyphColor="#D9CDBF"
            borderColor="#454920"
            glyph="+"
        />
    );
}

export function SubLocationPin({glyph}) {
    return (
        <Pin background="#DBB82D" glyphColor="#927B20" borderColor="#927B20" glyph={glyph} />
    );
}
