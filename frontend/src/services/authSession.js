let session = null;

export function setAuthSession(data) {
    session = data;
}

export function getAuthSession() {
    return session;
}

export function clearAuthSession() {
    session = null;
}