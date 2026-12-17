import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard/Dashboard";
import MyCourses from "./pages/MyCourses/MyCourses";
import "./App.css";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<Layout />}>

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/courses" element={<MyCourses />} />

                <Route path="/planner" element={<h1>Study Planner</h1>} />

                <Route path="/calendar" element={<h1>Weekly Calendar</h1>} />

            </Route>
            
        </Routes>
    );
}

export default App;