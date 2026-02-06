import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:5001/api/users/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", response.data.token);

      console.log("✅ Login successful:", response.data);
      //alert("Login successful!");

      navigate("/contacts");
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login‐container">
      <h2 className="signup‐title">Login Page</h2>

      <form onSubmit={handleLogin} className="signup‐form">
        <div className="form‐group">
          <label className="form‐label">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form‐input"
            placeholder="Enter your email"
          />
        </div>

        <div className="form‐group">
          <label className="form‐label">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form‐input"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          className="signup‐button"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? <span className="spinner"></span> : "LOGIN"}
        </button>
      </form>
    </div>
  );
};

export default Login;
