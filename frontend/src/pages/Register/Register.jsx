import { useState } from "react";
import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function handleRegister(e) {
    e.preventDefault();

    if (fullName.trim() === "") {
        setError("Please enter your full name.");
        return;
    }

    if (email.trim() === "") {
        setError("Please enter your email address.");
        return;
    }

    if (password === "") {
        setError("Please enter your password.");
        return;
    }

    setError("");
    console.log("Registration form validation successful");
}

    return (
        <div className="register-page">

            <div className="register-header">

                <div className="register-icon">
                    <GraduationCap size={24} />
                </div>

                <h1>Create Account</h1>
                <p>Start organizing your courses and study plan.</p>

            </div>

            <div className="register-card">
                <form onSubmit={handleRegister}>

                    <div className="register-form-group">
                        <label htmlFor="fullName">Full Name</label>
                        <input
                            type="text"
                            id="fullName"
                            placeholder="John Doe"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                        />
                    </div>

                    <div className="register-form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="alex.rivera@university.edu"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="register-form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    {error && <p className="register-error">{error}</p>}

                    <button type="submit" className="register-button">
                        Create Account
                    </button>

                </form>

                <div className="register-footer">
                    <p>
                        Already have an account?{" "}
                        <Link to="/login">Sign in</Link>
                    </p>
                </div>

            </div>

        </div>
    );
}

export default Register;