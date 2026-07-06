import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return toast.error("Email and Password are required.");
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData,
      );

      // Save Token
      localStorage.setItem("userToken", res.data.token);

      // Save User
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success(res.data.message);

      // Redirect to previous page if available
      const redirect = location.state?.redirect || "/";

      navigate(redirect);
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-section">
      <div className="login-container">
        <div className="login-left">
          <div className="login-overlay">
            <h1>Find Your Perfect Mehndi Artist</h1>

            <p>
              Explore beautiful mehndi profiles, connect with talented artists
              and book your special occasion with ease.
            </p>
          </div>
        </div>

        <div className="login-right">
          <div className="login-card">
            <img src="/assets/img/logo.png" alt="Logo" className="login-logo" />

            <h2>Welcome Back</h2>

            <p className="login-subtitle">Login to continue your journey</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <FaEnvelope className="input-icon" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                />
              </div>

              <div className="form-group">
                <FaLock className="input-icon" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                />

                <span
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              <div className="login-options">
                <label>
                  <input type="checkbox" />
                  Remember Me
                </label>

                <Link to="/forgot-password">Forgot Password?</Link>
              </div>

              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? "Signing In..." : "Login"}
              </button>
            </form>

            <div className="divider">
              <span>OR</span>
            </div>

            <button className="google-btn">Continue with Google</button>

            <div className="register-text">
              Don't have an account?
              <Link to="/register">Create Account</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
