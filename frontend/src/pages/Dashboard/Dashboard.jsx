import { useState } from "react";
import { Link } from "react-router-dom";
import StatCard from "../../components/StatCard/StatCard";
import { BookOpen, Clock, CircleCheck } from "lucide-react";
import "./Dashboard.css";

function Dashboard() {

    const studentName = "Alex";

    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric"
    });

    const [tasks, setTasks] = useState([
    {
        id: 1,
        name: "Data Structures & Algorithms",
        duration: 90,
        completed: true
    },
    {
        id: 2,
        name: "Computer Architecture",
        duration: 75,
        completed: false
    },
    {
        id: 3,
        name: "Operating Systems",
        duration: 45,
        completed: false
    }
]);
    function toggleTask(id) {
    setTasks((prevTasks) =>
        prevTasks.map((task) =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        )
    );
}

    const completedTasks = tasks.filter((task) => task.completed).length;

    const remainingTasks = tasks.length - completedTasks;

    const totalMinutes = tasks.reduce(
        (total, task) => total + task.duration,
        0
    );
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

    return (
        <div className="dashboard-page">

            <div className="dashboard-header">
                <h1>Welcome back, {studentName}</h1>
                <p>Here is your study overview for {today}.</p>
            </div>

            <div className="dashboard-stats">

    <StatCard
        title="Total Courses"
        value="5"
        description="Enrolled this semester"
        icon={<BookOpen size={18} />}
    />

   <StatCard
    title="Today's Study Duration"
    value={formatDuration(totalMinutes)}
    description={`Scheduled across ${tasks.length} sessions`}
    icon={<Clock size={18} />}
    />

    <StatCard
    title="Completed Tasks"
    value={`${completedTasks} / ${tasks.length}`}
    description={`${remainingTasks} sessions remaining today`}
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
            Adjust Plan
        </Link>

    </div>

    <div className="study-plan-list">

        {tasks.map((task) => (
            <div className="study-task" key={task.id}>

                <label className="study-task-info">
                    <input
                        type="checkbox"
                        defaultChecked={task.completed}
                        onChange={() => toggleTask(task.id)}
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