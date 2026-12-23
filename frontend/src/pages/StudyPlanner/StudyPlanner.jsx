import { formatDuration } from "../../utils/formatDuration";
import { formatDate } from "../../utils/formatDate";
import { useState, useEffect } from "react";
import {
    generatePlan,
    getDailyPlan
} from "../../services/planService";

import { getLocalDate } from "../../utils/getLocalDate";
import "./StudyPlanner.css";

function StudyPlanner() {
  const [studyHours, setStudyHours] = useState("3.5");
const [plan, setPlan] = useState(null);
const [loading, setLoading] = useState(false);
const [loadingPlan, setLoadingPlan] = useState(true);
const [error, setError] = useState("");
const [existingPlanConflict, setExistingPlanConflict] = useState(false);

const today = getLocalDate();

const sessions = plan?.sessions || [];

const totalMinutes = sessions.reduce(
    (total, session) => total + session.planned_minutes,
    0
);

useEffect(() => {
    let active = true;

    async function loadPlan() {
        try {
            const existingPlan = await getDailyPlan(today);

            if (active) {
                setPlan(existingPlan);
            }
        } catch (error) {
            if (active) {
                setError(error.message);
            }
        } finally {
            if (active) {
                setLoadingPlan(false);
            }
        }
    }

    loadPlan();

    return () => {
        active = false;
    };
}, [today]);

async function handleGeneratePlan(e) {
    e.preventDefault();

    if (loading || loadingPlan || plan || existingPlanConflict) {
        return;
    }

    setError("");

    const availableMinutes = Math.round(Number(studyHours) * 60);

    if (
        !Number.isInteger(availableMinutes) ||
        availableMinutes < 1 ||
        availableMinutes > 1440
    ) {
        setError("Please enter a valid study duration.");
        return;
    }

    try {
        setLoading(true);

        const newPlan = await generatePlan(
            today,
            availableMinutes
        );

        setPlan(newPlan);

    } catch (error) {
        setError(error.message);

        if (error.status === 409) {
            setExistingPlanConflict(true);
        }
    } finally {
        setLoading(false);
    }
}

async function handleViewExistingPlan() {
    try {
        setLoading(true);

        const existingPlan = await getDailyPlan(today);

        if (!existingPlan) {
            setError("The existing plan could not be found.");
            return;
        }

        setPlan(existingPlan);
        setExistingPlanConflict(false);
        setError("");

    } catch (error) {
        setError(error.message);
    } finally {
        setLoading(false);
    }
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
                            value={plan ? plan.total_minutes / 60 : studyHours}
                            onChange={(e) => setStudyHours(e.target.value)}
                            disabled={loading || loadingPlan || Boolean(plan)}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="generate-plan-button"
                        disabled={
                            loading ||
                            loadingPlan ||
                            Boolean(plan) ||
                            existingPlanConflict
                        }
                    >
                        {loading
                            ? "Loading..."
                            : plan
                                ? "Plan Already Created"
                                : "Generate Study Plan"}
                    </button>

                </form>
                {error && (
    <p className="planner-error" role="alert">
        {error}
    </p>
)}

{existingPlanConflict && (
    <button
        type="button"
        className="generate-plan-button"
        onClick={handleViewExistingPlan}
        disabled={loading}
    >
        View Existing Plan
    </button>
)}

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
        {loadingPlan && <p>Loading study plan...</p>}

{!loadingPlan && !plan && (
    <p>No study plan created for today.</p>
)}

        {sessions.map((session) => (
    <div className="session-item" key={session.id}>

        <div className="session-info">

            <h3>{session.course.name}</h3>

            <p>
                Exam {formatDate(session.course.exam_date.slice(0, 10))}
                {" · "}
                Difficulty {session.course.difficulty}/5
                {" · "}
                Knowledge {session.course.knowledge_level}/5
            </p>

        </div>

        <span className="session-duration">
            {formatDuration(session.planned_minutes)}
        </span>

    </div>
))}
    </div>

</div>

        </div>
    );
}

export default StudyPlanner;