import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import "../styles/global.css";
import { loginUser } from "../services/userApi";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  const { dispatch, showSuccess, showError } = useContext(AppContext);
  const navigate = useNavigate();
const handleClick = async () => {
  // Reset errors
  setEmailError("");
  setPasswordError("");
  setLoginError("");

  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();

  // Email validation
  if (!cleanEmail) {
    setEmailError("Enter email");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    setEmailError("Enter a valid email address");
    return;
  }

  // Password validation
  if (!cleanPassword) {
    setPasswordError("Enter password");
    return;
  }

  dispatch({ type: "SHOW_LOADER" });

  try {
    // Call backend API with normalized values
    const data = await loginUser(cleanEmail, cleanPassword);

    if (data.success && data.user?.isActive) {
      dispatch({
        type: "LOGIN",
        payload: {
          FirstName: data.user.firstName,
          LastName: data.user.lastName,
          email: data.user.email,
          departmentDisplay: data.user.departmentDisplay,
        },
      });

      showSuccess("Login successful!");
      navigate("/Home", { replace: true });
    } else {
      const msg = data.message || "Invalid credentials or inactive user";
      setLoginError(msg);
      showError(msg);
    }
  } catch (err) {
    console.error(err);
    setLoginError("Server error. Try again later.");
    showError("Server error. Try again later.");
  } finally {
    dispatch({ type: "HIDE_LOADER" });
  }
};

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Login</h1>

        <form>
          <input
            type="email"
            value={email}
            placeholder="Enter the email id"
            maxLength={20}
            className="login-input"
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError("");
              setLoginError("");
            }}
          />
          {emailError && <p className="error-text">{emailError}</p>}

          <input
            type="password"
            value={password}
            placeholder="Enter the password"
            maxLength={16}
            className="login-input"
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
              setLoginError("");
            }}
          />
          {passwordError && <p className="error-text">{passwordError}</p>}
          {loginError && <p className="error-text">{loginError}</p>}

          <button type="button" onClick={handleClick} className="login-button">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
