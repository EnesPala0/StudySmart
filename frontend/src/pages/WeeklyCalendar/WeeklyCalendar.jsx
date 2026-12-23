import { useState, useEffect } from "react";
import { formatDuration } from "../../utils/formatDuration";
import { getLocalDate } from "../../utils/getLocalDate";
import { getWeekDays } from "../../utils/getWeekDays";
import { getPlans } from "../../services/planService";
import "./WeeklyCalendar.css";

function WeeklyCalendar() {
  const today = getLocalDate();

const weekDays = getWeekDays();

const from = weekDays[0].date;
const to = weekDays[6].date;

const [plans, setPlans] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
    let active = true;

    async function loadWeeklyPlans() {
        try {
            const data = await getPlans(from, to);

            if (active) {
                setPlans(data);
            }
        } catch (error) {
            if (active) {
                setError(error.message);
            }
        } finally {
            if (active) {
                setLoading(false);
            }
        }
    }

    loadWeeklyPlans();

    return () => {
        active = false;
    };
}, [from, to]);

const weeklySessions = weekDays.map((day) => {
    const plan = plans.find(
        (plan) => plan.date.slice(0, 10) === day.date
    );

    return {
        ...day,
        sessions: (plan?.sessions || []).map((session) => ({
            id: session.id,
            name: session.course.name,
            duration: session.planned_minutes,
            completed: session.is_completed
        }))
    };
});
    return (
        <div className="calendar-page">

            <div className="calendar-header">
                <h1>Weekly Calendar</h1>

                <p>
                    Monday to Sunday view of your saved daily
                    study sessions.
                </p>
            </div>
            {loading && <p>Loading weekly calendar...</p>}

{error && (
    <p className="calendar-error" role="alert">
        {error}
    </p>
)}
            <div className="calendar-grid">

    {weeklySessions.map((day) => (

        <div
            key={day.day}
            className={`calendar-day ${day.date === today ? "current-day" : ""}`}
        >

            <div className="calendar-day-header">

                <span className="calendar-day-name">
                    {day.day}
                </span>

                <span className="calendar-day-total">
                    {formatDuration(
                        day.sessions.reduce(
                            (total, session) => total + session.duration,
                            0
                        )
                    )}
                </span>

            </div>

            <div className="calendar-sessions">
                {!loading && !error && day.sessions.length === 0 && (
    <p className="calendar-empty">
        No sessions
    </p>
)}

                {day.sessions.map((session) => (

    <div
        className={`calendar-session ${
            session.completed ? "completed-session" : ""
        }`}
        key={session.id}
    >

        <span className="calendar-session-name">
            {session.name}
        </span>

        <span className="calendar-session-duration">
            {formatDuration(session.duration)}
        </span>

        {session.completed && (
            <span className="calendar-session-status">
                Completed
            </span>
        )}

    </div>

))}

            </div>

        </div>

    ))}

</div>

        </div>
    );
}

export default WeeklyCalendar;