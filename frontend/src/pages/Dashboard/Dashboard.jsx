import { formatDuration } from "../../utils/formatDuration";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import StatCard from "../../components/StatCard/StatCard";
import { BookOpen, Clock, CircleCheck } from "lucide-react";
import { getCourses } from "../../services/courseService";

import {
    getDailyPlan,
    completeSession
} from "../../services/planService";

import { getAuthSession } from "../../services/authSession";
import { getLocalDate } from "../../utils/getLocalDate";
import "./Dashboard.css";

function Dashboard() {

    const studentName = getAuthSession()?.user?.name || "Student";

const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric"
});

const date = getLocalDate();

const [courses, setCourses] = useState([]);
const [tasks, setTasks] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [taskError, setTaskError] = useState("");
const [completingTaskId, setCompletingTaskId] = useState(null);

useEffect(() => {
    let active = true;

    async function loadDashboard() {
        try {
            const [courseData, planData] = await Promise.all([
                getCourses(),
                getDailyPlan(date)
            ]);

            if (active) {
                setCourses(courseData);

                const dailyTasks = (planData?.sessions || []).map(
                    (session) => ({
                        id: session.id,
                        name: session.course.name,
                        duration: session.planned_minutes,
                        completed: session.is_completed
                    })
                );

                setTasks(dailyTasks);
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

    loadDashboard();

    return () => {
        active = false;
    };
}, [date]);

async function toggleTask(id) {
    const task = tasks.find((task) => task.id === id);

    if (!task || task.completed || completingTaskId !== null) {
        return;
    }

    setTaskError("");

    try {
        setCompletingTaskId(id);

        const updatedSession = await completeSession(id);

        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id
                    ? {
                        ...task,
                        completed: updatedSession.is_completed
                    }
                    : task
            )
        );

    } catch (error) {
        setTaskError(error.message);
    } finally {
        setCompletingTaskId(null);
    }
}

const completedTasks = tasks.filter(
    (task) => task.completed
).length;

const remainingTasks = tasks.length - completedTasks;

const totalMinutes = tasks.reduce(
    (total, task) => total + task.duration,
    0
);
    


    return (
        <div className="dashboard-page">

            <div className="dashboard-header">
                <h1>Welcome back, {studentName}</h1>
                <p>Here is your study overview for {today}.</p>
            </div>

            <div className="dashboard-stats">

    <StatCard
        title="Total Courses"
        value={loading || error ? "—" : courses.length}
        description="Enrolled this semester"
        icon={<BookOpen size={18} />}
    />

   <StatCard
    title="Today's Study Duration"
    value={loading || error ? "—" : formatDuration(totalMinutes)}
    description={`Scheduled across ${tasks.length} sessions`}
    icon={<Clock size={18} />}
    />

    <StatCard
    title="Completed Tasks"
    value={loading || error ? "—" : `${completedTasks} / ${tasks.length}`}
    description={loading || error ? "—" : `${remainingTasks} sessions remaining today`}
    icon={<CircleCheck size={18} />}
    />

</div>

<div className="study-plan">

    <div className="study-plan-header">

        <div>
            <h2>Today's Study Plan</h2>
            <p>Check off each study block as you finish it.</p>
        </div>

        <Link to="/planner" className="adjust-plan">
            View Planner
        </Link>

    </div>

    <div className="study-plan-list">
        {loading && <p>Loading your study plan...</p>}

{error && (
    <p className="dashboard-error" role="alert">
        {error}
    </p>
)}

{taskError && (
    <p className="dashboard-error" role="alert">
        {taskError}
    </p>
)}

{!loading && !error && tasks.length === 0 && (
    <p>No study plan available for today.</p>
)}

        {tasks.map((task) => (
            <div className="study-task" key={task.id}>

                <label className="study-task-info">
                    <input
    type="checkbox"
    checked={task.completed}
    onChange={() => toggleTask(task.id)}
    disabled={
        task.completed ||
        completingTaskId !== null
    }
/>

                    <span>{task.name}</span>
                </label>

                <span className="task-duration">
                    {formatDuration(task.duration)}
                </span>

            </div>
        ))}

    </div>

</div>

</div>
    );
}

export default Dashboard;