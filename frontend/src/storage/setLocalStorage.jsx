export function setTokenLocalStorage(value) {
    localStorage.setItem("token", value);
}

export function getTokenLocalStorage() {
    return localStorage.getItem("token");
}

export function setTokenTypeLocalStorage(value) {
    localStorage.setItem("tokenType", value);
}

export function getTokenTypeLocalStorage() {
    return localStorage.getItem("tokenType");
}

export function setIsLoggedLocalStorage(value) {
    localStorage.setItem("isLogged", value);
}

export function getIsLoggedLocalStorage() {
    return localStorage.getItem("isLogged") == "true";
}

export function setRoleLocalStorage(value) {
    localStorage.setItem("role", value);
}

export function getRoleLocalStorage() {
    return localStorage.getItem("role");
}

export function resetDataLocalStorage() {
    setTokenLocalStorage("");
    setTokenTypeLocalStorage("");
    setRoleLocalStorage("");
    setIsLoggedLocalStorage(false);
}

export function getAuthToken() {
    return [getTokenTypeLocalStorage(), getTokenLocalStorage()].join("");
}
