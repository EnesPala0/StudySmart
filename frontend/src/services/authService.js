import { apiRequest } from "./api";

export function registerUser(userData) {
    return apiRequest("/auth/register", {
        method: "POST",
        body: userData
    });
}