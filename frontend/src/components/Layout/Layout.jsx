import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X, GraduationCap } from "lucide-react";
import Sidebar from "../Sidebar/Sidebar";
import "./Layout.css";

function Layout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="layout">

            <header className="mobile-header">

                <div className="mobile-brand">
                    <GraduationCap size={24} />
                    <h2>StudySmart</h2>
                </div>

                <button
                    type="button"
                    className="mobile-menu-button"
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isSidebarOpen}
                    aria-controls="main-sidebar"
                >
                    {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

            </header>

            <Sidebar
                isOpen={isSidebarOpen}
                onNavigate={() => setIsSidebarOpen(false)}
            />

            <main className="layout-content">
                <Outlet />
            </main>

        </div>
    );
}

export default Layout;