/** @type {import('tailwindcss').Config} */
export default {
    purge: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
    content: [],
    theme: {
        extend: {
            // spacing: {
            //     colw: "var(--column-width)",
            //     pad: "var(--padding)",
            //     gut: "var(--gutter)",
            // },
            spacing: () => {
                const colHeadTail = {};
                for (let i = 0; i <= 12; i++) {
                    colHeadTail[
                        `col-head-${i}`
                    ] = `calc(var(--padding) + (var(--column-width) + var(--gutter)) * ${
                        i - 1
                    })`;

                    colHeadTail[
                        `col-tail-${i}`
                    ] = `calc(var(--padding) + var(--column-width) + (var(--column-width) + var(--gutter)) * ${
                        i - 1
                    })`;

                    colHeadTail[
                        `col-num-${i}`
                    ] = `calc(var(--column-width) * ${i} + var(--gutter) * ${
                        i - 1
                    })`;
                }
                colHeadTail["gutter"] = "var(--gutter)";
                colHeadTail["padding"] = "var(--padding)"
                return colHeadTail;
            },
        },
        colors: {
            black: "#262626",
            green: "#555932",
            white: "#d9cdbf",
            brown: "#8c3807",
            red: "#bf2e21",
        },
        fontFamily: {
            logo: '"Hepta Slab", serif',
        },
    },
    plugins: [],
};
