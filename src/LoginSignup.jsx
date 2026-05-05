// LoginSignup.jsx
import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const LoginSignup = ({ mode, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { email, password };

    try {
      const endpoint =
        mode === "login"
          ? "http://localhost:4000/api/user/login"
          : "http://localhost:4000/api/user/signup";
      const res = await axios.post(endpoint, payload);
      setMessage(`${mode === "login" ? "Login" : "Signup"} successful!`);
      onLoginSuccess && onLoginSuccess(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {mode === "login" ? "Welcome Back 👋" : "Create an Account"}
        </h2>
        <p style={styles.subtitle}>
          {mode === "login"
            ? "Login to continue managing your invoices"
            : "Sign up to start using the system"}
        </p>

        {message && <p style={styles.message}>{message}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            {mode === "login" ? "Login" : "Signup"}
          </button>
        </form>

        <div style={styles.footerText}>
          {mode === "login" ? (
            <p>
              Don't have an account?{" "}
              <Link to="/signup" style={styles.link}>
                Signup
              </Link>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <Link to="/login" style={styles.link}>
                Login
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    maxWidth: "400px",
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: "15px",
    padding: "40px 30px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    fontSize: "24px",
    marginBottom: "10px",
    fontWeight: "600",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "#fff",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  footerText: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#666",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "500",
  },
  message: {
    color: "#d9534f",
    marginBottom: "10px",
    fontSize: "14px",
  },
};

export default LoginSignup;

