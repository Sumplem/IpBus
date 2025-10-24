import axios from "axios";
import { getAuthToken } from "../storage/setLocalStorage";

export function configAxios() {
    // axios.defaults.baseURL = "http://localhost:8080/api";
    axios.defaults.baseURL = "Change to your backend api URL";
    // updateAuthToken();
    // axios.defaults.headers.post["Content-Type"] =
    //     "application/x-www-form-urlencoded";
}

export function updateAuthToken() {
    axios.defaults.headers.common["Authorization"] = getAuthToken();
}

export function getAuthHeader() {
    return {
        headers: {
            Authorization: getAuthToken(),
        },
    };
}
