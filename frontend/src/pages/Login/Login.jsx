import { Link } from "react-router-dom";
import { useState } from "react";
import { GraduationCap } from "lucide-react";
import "./Login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (email.trim() === "") {
        setError("Please enter your email address.");
        return;
    }

    if (password === "") {
        setError("Please enter your password.");
        return;
    }

    setError("");
    console.log("Form validation successful");
}

  return (
    <div className="login-page">

    <div className="login-header">
       
      <div className="login-icon">
        <GraduationCap size={24} />
      </div>

      <h1>StudySmart</h1>
      <p>Sign in to manage your courses and daily study plan.</p>

    </div>

      <div className="login-card">
        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              id="email"
              placeholder="alex.rivera@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="login-button">
            Sign In
          </button>

        </form>

        <div className="login-footer">
          <p>
            Don't have an account?{" "}
            <Link to="/register">Create an account</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;