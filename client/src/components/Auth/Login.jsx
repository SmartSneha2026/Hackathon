import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      alert("Login successful!");
      navigate("/notepad");
    } else {
      alert("Please enter email and password.");
    }
  };

  return (
    <div style={{ 
      backgroundColor: "#F3F4F6", 
      minHeight: "100vh", 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center" 
    }}>
      <div style={{ 
        backgroundColor: "#fff", 
        padding: "40px", 
        borderRadius: "8px", 
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)", 
        width: "350px",
        textAlign: "center"
      }}>
        <h2 style={{ marginBottom: "20px", color: "#111827" }}>Sign In</h2>
        <p style={{ marginBottom: "20px", color: "#6B7280", fontSize: "14px" }}>Enter your credentials to continue</p>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: "10px 12px", marginBottom: "12px", borderRadius: "6px", border: "1px solid #D1D5DB", fontSize: "14px" }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "10px 12px", marginBottom: "12px", borderRadius: "6px", border: "1px solid #D1D5DB", fontSize: "14px" }}
            required
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", fontSize: "12px", color: "#6B7280" }}>
            <label>
              <input type="checkbox" style={{ marginRight: "6px" }} />
              Remember me
            </label>
            <a href="#" style={{ color: "#2563EB", textDecoration: "none" }}>Forgot password?</a>
          </div>
          <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#2563EB", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" }}>
            Sign In
          </button>
        </form>
        <p style={{ marginTop: "16px", fontSize: "12px", color: "#6B7280" }}>
          Don't have an account? <a href="/register" style={{ color: "#2563EB", textDecoration: "none" }}>Create one</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
