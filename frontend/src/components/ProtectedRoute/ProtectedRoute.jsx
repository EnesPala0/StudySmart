import { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import {
    getAuthSession,
    clearAuthSession
} from "../../services/authSession";
import { checkAuth } from "../../services/authService";

function ProtectedRoute() {
    const token = getAuthSession()?.token;
    const [status, setStatus] = useState("checking");
    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
    function handleSessionExpired() {
        setStatus("unauthenticated");
    }

    window.addEventListener(
        "auth:expired",
        handleSessionExpired
    );

    return () => {
        window.removeEventListener(
            "auth:expired",
            handleSessionExpired
        );
    };
}, []);

    useEffect(() => {
        if (!token) {
            return;
        }

        let active = true;

        async function verifySession() {
            try {
                await checkAuth(token);

                if (active) {
                    setStatus("authenticated");
                }
            } catch (error) {
                if (!active) {
                    return;
                }

                if (error.status === 401) {
                    clearAuthSession();
                    setStatus("unauthenticated");
                } else {
                    setStatus("error");
                }
            }
        }

        verifySession();

        return () => {
            active = false;
        };
    }, [token, attempt]);

    if (!token || status === "unauthenticated") {
        return <Navigate to="/login" replace />;
    }

    if (status === "checking") {
        return <p>Checking authentication...</p>;
    }

    if (status === "error") {
        return (
            <div>
                <p>Unable to verify your session.</p>

                <button
                    onClick={() => {
                        setStatus("checking");
                        setAttempt((prev) => prev + 1);
                    }}
                >
                    Try Again
                </button>
            </div>
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;