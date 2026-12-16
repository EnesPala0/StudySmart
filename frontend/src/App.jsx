import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login/Login";
import "./App.css";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<h1>Register</h1>} />
        </Routes>
    );
}

export default App;