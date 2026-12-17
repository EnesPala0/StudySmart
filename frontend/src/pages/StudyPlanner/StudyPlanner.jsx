import { useState } from "react";
import "./StudyPlanner.css";

function StudyPlanner() {
  const initialSessions = [
    {
        id: 1,
        name: "Data Structures & Algorithms",
        examDate: "2026-12-18",
        difficulty: 4,
        knowledge: 3,
        duration: 90
    },
    {
        id: 2,
        name: "Computer Architecture",
        examDate: "2026-12-21",
        difficulty: 5,
        knowledge: 2,
        duration: 75
    },
    {
        id: 3,
        name: "Operating Systems",
        examDate: "2026-12-23",
        difficulty: 4,
        knowledge: 3,
        duration: 45
    }
];
const [studyHours, setStudyHours] = useState("3.5");

const [sessions, setSessions] = useState(initialSessions);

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
function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}
const totalMinutes = sessions.reduce(
    (total, session) => total + session.duration,
    0
);
function handleGeneratePlan(e) {
    e.preventDefault();

    const availableMinutes = Math.round(Number(studyHours) * 60);

    const initialTotal = initialSessions.reduce(
        (total, session) => total + session.duration,
        0
    );

    let allocatedMinutes = 0;

    const newSessions = initialSessions.map((session, index) => {

        const duration =
            index === initialSessions.length - 1
                ? availableMinutes - allocatedMinutes
                : Math.floor(
                    (session.duration / initialTotal) * availableMinutes
                );

        allocatedMinutes += duration;

        return {
            ...session,
            duration: duration
        };
    });

    setSessions(newSessions);
}
    return (
        <div className="planner-page">

            <div className="planner-header">
                <h1>Study Planner</h1>
                <p>
                    Set your available study time for today to
                    generate a recommended course breakdown.
                </p>
            </div>

            <div className="planner-form-card">

                <form
                    className="planner-form"
                    onSubmit={handleGeneratePlan}
                >

                    <div className="planner-form-group">

                        <label htmlFor="studyHours">
                            Daily Available Study Time (Hours)
                        </label>

                        <input
                            type="number"
                            id="studyHours"
                            min="0.25"
                            max="24"
                            step="0.25"
                            value={studyHours}
                            onChange={(e) => setStudyHours(e.target.value)}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="generate-plan-button"
                    >
                        Generate Study Plan
                    </button>

                </form>

            </div>
            <div className="recommended-sessions">

    <div className="recommended-header">

        <div>
            <h2>Recommended Study Sessions</h2>

            <p>
                Prioritized by upcoming exam date, difficulty,
                and current knowledge level.
            </p>
        </div>

        <span className="total-duration">
            {formatDuration(totalMinutes)} total
        </span>

    </div>

    <div className="session-list">

        {sessions.map((session) => (
            <div className="session-item" key={session.id}>

                <div className="session-info">

                    <h3>{session.name}</h3>

                    <p>
                        Exam {formatDate(session.examDate)}
                        {" · "}
                        Difficulty {session.difficulty}/5
                        {" · "}
                        Knowledge {session.knowledge}/5
                    </p>

                </div>

                <span className="session-duration">
                    {formatDuration(session.duration)}
                </span>

            </div>
        ))}

    </div>

</div>

        </div>
    );
}

export default StudyPlanner;