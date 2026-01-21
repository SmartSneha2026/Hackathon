import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (name && email && password) {
      alert("Registration successful!");
      navigate("/login");
    } else {
      alert("Please fill all fields.");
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
        <h2 style={{ marginBottom: "20px", color: "#111827" }}>Create Account</h2>
        <p style={{ marginBottom: "20px", color: "#6B7280", fontSize: "14px" }}>Enter your details to register</p>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: "10px 12px", marginBottom: "12px", borderRadius: "6px", border: "1px solid #D1D5DB", fontSize: "14px" }}
            required
          />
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
            style={{ width: "100%", padding: "10px 12px", marginBottom: "20px", borderRadius: "6px", border: "1px solid #D1D5DB", fontSize: "14px" }}
            required
          />
          <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#2563EB", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" }}>
            Register
          </button>
        </form>
        <p style={{ marginTop: "16px", fontSize: "12px", color: "#6B7280" }}>
          Already have an account? <a href="/login" style={{ color: "#2563EB", textDecoration: "none" }}>Sign in</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
