import { NavLink, Link } from "react-router-dom";
import {
    GraduationCap,
    LayoutDashboard,
    BookOpen,
    ClipboardList,
    CalendarDays,
    LogOut
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <GraduationCap size={24} />
                <h2>StudySmart</h2>
            </div>

            <nav className="sidebar-nav">

                <NavLink to="/dashboard" className="sidebar-link">
                    <LayoutDashboard size={18} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/courses" className="sidebar-link">
                    <BookOpen size={18} />
                    <span>My Courses</span>
                </NavLink>

                <NavLink to="/planner" className="sidebar-link">
                    <ClipboardList size={18} />
                    <span>Study Planner</span>
                </NavLink>

                <NavLink to="/calendar" className="sidebar-link">
                    <CalendarDays size={18} />
                    <span>Weekly Calendar</span>
                </NavLink>

            </nav>

            <Link to="/login" className="sidebar-logout">
                <LogOut size={18} />
                <span>Logout</span>
            </Link>

        </aside>
    );
}

export default Sidebar;