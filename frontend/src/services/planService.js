import { apiRequest } from "./api";
import { getAuthSession } from "./authSession";

export function generatePlan(date, totalMinutes) {
    return apiRequest("/plans/generate", {
        method: "POST",
        token: getAuthSession()?.token,
        body: {
            date: date,
            total_minutes: totalMinutes
        }
    });
}

export function getPlans(from, to) {
    const params = new URLSearchParams();

    if (from) {
        params.set("from", from);
    }

    if (to) {
        params.set("to", to);
    }

    const query = params.toString();

    return apiRequest(
        `/plans${query ? `?${query}` : ""}`,
        {
            token: getAuthSession()?.token
        }
    );
}

export async function getDailyPlan(date) {
    const plans = await getPlans(date, date);

    return plans[0] || null;
}
export function completeSession(id) {
    return apiRequest(`/sessions/${id}/complete`, {
        method: "PATCH",
        token: getAuthSession()?.token
    });
}