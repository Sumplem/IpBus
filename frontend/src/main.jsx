import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./app/App.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { configAxios } from "./api/AxiosConfig.jsx";

configAxios();

createRoot(document.getElementById("root")).render(
    // <StrictMode>
        <Provider store={store}>
            <App />
        </Provider>
    // {/* </StrictMode> */}
);
