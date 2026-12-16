import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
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
                <form>

                    <div className="register-form-group">
                        <label htmlFor="fullName">Full Name</label>
                        <input
                            type="text"
                            id="fullName"
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="register-form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="alex.rivera@university.edu"
                        />
                    </div>

                    <div className="register-form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Create a password"
                        />
                    </div>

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