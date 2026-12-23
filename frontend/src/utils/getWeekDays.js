import { getLocalDate } from "./getLocalDate";

export function getWeekDays() {
    const today = new Date();

    const monday = new Date(today);

    const dayOffset = (today.getDay() + 6) % 7;

    monday.setDate(today.getDate() - dayOffset);

    return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(monday);

        date.setDate(monday.getDate() + index);

        return {
            day: date.toLocaleDateString("en-US", {
                weekday: "short"
            }),
            date: getLocalDate(date)
        };
    });
}