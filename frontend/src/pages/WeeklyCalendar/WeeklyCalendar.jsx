import "./WeeklyCalendar.css";

function WeeklyCalendar() {
  const weeklySessions = [
    {
        day: "Mon",
        sessions: [
            { name: "Data Structures", duration: 90 },
            { name: "Discrete Math", duration: 90 }
        ]
    },
    {
        day: "Tue",
        sessions: [
            { name: "Comp. Architecture", duration: 90 },
            { name: "Database Systems", duration: 60 }
        ]
    },
    {
        day: "Wed",
        sessions: [
            { name: "Operating Systems", duration: 90 },
            { name: "Data Structures", duration: 90 }
        ]
    },
    {
        day: "Thu",
        sessions: [
            { name: "Comp. Architecture", duration: 75 },
            { name: "Discrete Math", duration: 60 }
        ]
    },
    {
        day: "Fri",
        sessions: [
            { name: "Operating Systems", duration: 90 },
            { name: "Database Systems", duration: 60 }
        ]
    },
    {
        day: "Sat",
        sessions: [
            { name: "Data Structures", duration: 90 },
            { name: "Comp. Architecture", duration: 75 },
            { name: "Operating Systems", duration: 45 }
        ]
    },
    {
        day: "Sun",
        sessions: [
            { name: "Data Structures", duration: 60 },
            { name: "Comp. Architecture", duration: 60 }
        ]
    }
];
function formatDuration(minutes) {
  
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
        return `${remainingMinutes}m`;
    }

    if (remainingMinutes === 0) {
        return `${hours}h`;
    }

    return `${hours}h ${remainingMinutes}m`;
}
const today = new Date().toLocaleDateString("en-US", {
    weekday: "short"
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
            <div className="calendar-grid">

    {weeklySessions.map((day) => (

        <div
            key={day.day}
            className={`calendar-day ${day.day === today ? "current-day" : ""}`}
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

                {day.sessions.map((session, index) => (

                    <div className="calendar-session" key={index}>

                        <span className="calendar-session-name">
                            {session.name}
                        </span>

                        <span className="calendar-session-duration">
                            {formatDuration(session.duration)}
                        </span>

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