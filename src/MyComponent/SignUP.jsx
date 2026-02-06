import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [username, setuserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [isClicked, setIsClicked] = useState(false);

  const navigate = useNavigate();

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsClicked(true);
    setLoading(true);

    let tempErrors = {};

    if (!username.trim()) tempErrors.username = "Full name is required";
    if (!email.trim()) tempErrors.email = "Email is required";
     if (!validateEmail(email)) tempErrors.email = "Enter a valid email";
    if (!password.trim()) tempErrors.password = "Password is required";

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length !== 0) {
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5001/api/users/register",
        { username, email, password }
      );
      localStorage.setItem("token", response.data.token);
      navigate("/contacts");
    } catch (error) {
      console.error(error.response?.data || error.message);
      setErrors({ form: "Signup failed. Please try again." });
    } finally {
      setLoading(false);
    }

    setuserName("");
    setEmail("");
    setPassword("");
    setIsClicked(false);
  };

  return (
    <div className="signup‐container">
      <h2 className="signup‐title">Signup Page</h2>

      <form onSubmit={handleSignup} className="signup‐form">
        <div className="form‐group">
          <label className="form‐label">Full Name</label>
          <input
            value={username}
            onChange={(e) => setuserName(e.target.value)}
            type="text"
            className="form‐input"
            placeholder="Enter your full name"
          />
          {isClicked && errors.username && (
            <p className="error‐text">{errors.username}</p>
          )}
        </div>

        <div className="form‐group">
          <label className="form‐label">Email Address</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="form‐input"
            placeholder="Enter your email"
          />
          {isClicked && errors.email && (
            <p className="error‐text">{errors.email}</p>
          )}
        </div>

        <div className="form‐group">
          <label className="form‐label">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="form‐input"
            placeholder="Enter your password"
          />
          {isClicked && errors.password && (
            <p className="error‐text">{errors.password}</p>
          )}
        </div>

        {errors.form && <p className="error‐text">{errors.form}</p>}

        <button type="submit" className="signup‐button">
          {loading ? <span className="spinner"></span> : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default SignUp;
