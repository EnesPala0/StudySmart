import {
    getAuthSession,
    clearAuthSession
} from "./authSession";

const BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export async function apiRequest(
    endpoint,
    { method = "GET", body, token } = {}
) {
    const headers = {};

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {

    if (
        response.status === 401 &&
        token &&
        getAuthSession()?.token === token
    ) {
        clearAuthSession();

        window.dispatchEvent(
            new Event("auth:expired")
        );
    }

    const error = new Error(
        response.status >= 500
            ? "Server error. Please try again."
            : data?.error || "Request failed."
    );

    error.status = response.status;

    throw error;
}

    return data;
}