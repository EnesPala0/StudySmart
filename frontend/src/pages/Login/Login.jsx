import { GraduationCap } from "lucide-react";
import "./Login.css";

function Login() {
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
        <form>

          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              id="email"
              placeholder="alex.rivera@university.edu"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>

        </form>

        <div className="login-footer">
          <p>
            Don't have an account? <a href="/register">Create an account</a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;