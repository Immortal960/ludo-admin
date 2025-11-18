import { useState } from "react";
import Api from "../api/Api";
import { useNavigate } from "react-router-dom";
import loginlogo from "../assets/loginleft.jpg";

export default function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin"); // default
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
    
      const endpoint =
        role === "admin"
          ? "/admin/login"
          : "/admin/superadmin/login";

      const res = await Api.post(endpoint, { email, password });

      console.log("Response:", res.data);

      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", role);

        navigate("/Dashboard");
      } else {
        setError("Invalid response from server");
      }
    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        "Login failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Left side */}
      <div className="login-left">
        <div className="logo">Admin</div>
        <h1>Hi, Welcome back</h1>
        <p>More effectively with optimized workflows.</p>
        <div className="illustration">
          <div className="browser-window">
            <div className="browser-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>
            <div className="browser-body">
              <div className="white-box">
                <div className="blue-box"></div>
                <h2>Admin Panel</h2>
              </div>
              <img
                src={loginlogo}
                alt="Login illustration"
                height="120"
                width="200"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="login-right">
        <div className="help">Need help?</div>
        <div className="login-box">
          <h2>Sign in to your account</h2>

          <form onSubmit={handleSubmit}>
            <label>Select Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="role-select"
            >
              <option value="admin">Admin</option>
              <option value="superadmin">Super Admin</option>
            </select>

            <label>Email address</label>
            <input
              type="email"
              placeholder="dummy123@gmail.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <div className="password-field" style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="•••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="eye-icon"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{
                  cursor: "pointer",
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>

            {error && <p className="error-text" style={{ color: "red" }}>{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
