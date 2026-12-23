import { clearAuthSession } from "../../services/authSession";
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

function Sidebar({ isOpen, onNavigate }) {

    function handleLogout() {
        clearAuthSession();
        onNavigate?.();
    }

    return (
        <aside
            id="main-sidebar"
            className={`sidebar ${isOpen ? "sidebar-open" : ""}`}
        >

            <div className="sidebar-brand">
                <GraduationCap size={24} />
                <h2>StudySmart</h2>
            </div>

            <nav className="sidebar-nav">

                <NavLink 
                    to="/dashboard" 
                    className="sidebar-link"
                    onClick={onNavigate}
                >

                    <LayoutDashboard size={18} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink 
                    to="/courses" 
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    <BookOpen size={18} />
                    <span>My Courses</span>
                </NavLink>

                <NavLink 
                    to="/planner" 
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    <ClipboardList size={18} />
                    <span>Study Planner</span>
                </NavLink>

                <NavLink 
                    to="/calendar" 
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    <CalendarDays size={18} />
                    <span>Weekly Calendar</span>
                </NavLink>

            </nav>

            <Link 
                to="/login" 
                className="sidebar-logout"
                onClick={handleLogout}
            >
                <LogOut size={18} />
                <span>Logout</span>
            </Link>

        </aside>
    );
}

export default Sidebar;