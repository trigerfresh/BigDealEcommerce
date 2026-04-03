import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import HeaderWarper from "../Header/HeaderWarper";
import Footer from "../Header/Footer";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const sessionId = localStorage.getItem("sessionId");
const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${BASE_URL}/password/login`,
        formData,
        { withCredentials: true }, // ⭐ important
      );

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      const sessionId = localStorage.getItem("sessionId");
      navigate("/layout3");
      if (sessionId) {
        await axios.post(
          `${BASE_URL}/session/create-session`,
          {},
          {
            headers: {
              "session-id": sessionId,
            },
            withCredentials: true, // ⭐ important
          },
        );
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      <HeaderWarper />

      <div style={styles.container}>
        {/* LEFT SIDE */}
        <div style={styles.left}>
          {/* Breadcrumb */}
          <div style={styles.breadcrumb}>
            <Link to="/layout3" style={styles.breadcrumbLink}>
              Home
            </Link>

            <span style={styles.breadcrumbSeparator}>&gt;</span>

            <span style={styles.breadcrumbCurrent}>Login</span>
          </div>

          <h1 style={styles.title}>
            Welcome Back to{" "}
            <span style={{ color: "rgba(236, 167, 6, 0.8)" }}>BigDeal</span>
          </h1>

          <h4>Login to continue your shopping journey.</h4>

          <p style={styles.subtitle}>
            Access your account to explore amazing products, manage orders, and
            grab the best deals.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/5087/5087579.png"
            alt="login"
            style={{ width: "200px", marginTop: "20px" }}
          />
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.formCard}>
          <h2 style={{ marginBottom: "20px" }}>Login</h2>

          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
            />

            <button type="submit" style={styles.button}>
              Login
            </button>
          </form>

          <p style={{ marginTop: "15px", textAlign: "center" }}>
            Forgot password?{" "}
            <Link to="/layout3/forgot-password" style={{ color: "#007bff" }}>
              Click here
            </Link>
          </p>

          <p style={{ marginTop: "10px", textAlign: "center" }}>
            Don't have an account?{" "}
            <Link
              to="/layout3/register"
              style={{ color: "#007bff", fontWeight: "bold" }}
            >
              Register
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Login;

const styles = {
  container: {
    display: "flex",
    minHeight: "85vh",
    padding: "40px",
    background: "linear-gradient(135deg,#f6f9fc,#eef2ff)",
    alignItems: "center",
    justifyContent: "center",
    gap: "50px",
  },

  breadcrumb: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "14px",
  },

  breadcrumbLink: {
    textDecoration: "none",
    color: "#007bff",
  },

  breadcrumbSeparator: {
    color: "#888",
  },

  breadcrumbCurrent: {
    fontWeight: "500",
  },

  left: {
    flex: 1,
    maxWidth: "500px",
  },

  title: {
    fontSize: "48px",
    fontWeight: "bold",
  },

  subtitle: {
    marginTop: "15px",
    color: "#555",
    lineHeight: "1.6",
  },

  formCard: {
    width: "420px",
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
  },

  button: {
    padding: "12px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
