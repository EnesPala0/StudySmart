import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { setAuthSession } from "../../services/authSession";
import { useState } from "react";
import { GraduationCap } from "lucide-react";
import "./Login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    if (loading) {
        return;
    }

    setError("");

    if (email.trim() === "") {
        setError("Please enter your email address.");
        return;
    }

    if (password === "") {
        setError("Please enter your password.");
        return;
    }

    try {
        setLoading(true);

        const data = await loginUser({
            email: email.trim(),
            password: password
        });

        if (!data?.token || !data?.user) {
            setError("Invalid server response.");
            return;
        }

        setAuthSession({
            token: data.token,
            user: data.user
        });

        navigate("/dashboard", { replace: true });

    } catch (error) {
        setError(
            error.status
                ? error.message
                : "Unable to connect to the server."
        );
    } finally {
        setLoading(false);
    }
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

          <button
              type="submit"
              className="login-button"
              disabled={loading}
          >
              {loading ? "Signing In..." : "Sign In"}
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