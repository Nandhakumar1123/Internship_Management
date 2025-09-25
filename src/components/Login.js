import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const container = {
  maxWidth: 520,
  margin: "24px auto",
  background: "#fff",
  padding: 20,
  borderRadius: 10,
  boxShadow: "0 6px 20px rgba(2,6,23,0.06)"
};

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErr("");
    const raw = localStorage.getItem("ims_users");
    const users = raw ? JSON.parse(raw) : [];
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) {
      setErr("Invalid credentials");
      return;
    }
    // Do not store password in session in real app; kept simple
    const sessionUser = { id: found.id, name: found.name, email: found.email, role: found.role };
    onLogin(sessionUser);
    navigate("/dashboard");
  };

  return (
    <div style={container}>
      <h2 style={{ margin: 0 }}>Login</h2>
      <p style={{ color: "#64748b" }}>Use your registered email & password</p>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={input} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} style={input} />
        {err && <div style={{ color: "#ef4444" }}>{err}</div>}
        <div style={{ display: "flex", gap: 8 }}>
          <button style={btn}>Login</button>
          <Link to="/" style={{ alignSelf: "center", color: "#06b6d4" }}>Register</Link>
        </div>
      </form>
    </div>
  );
}

const input = { padding: "10px", borderRadius: 8, border: "1px solid #e6eef7" };
const btn = { background: "#0ea5e9", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8, cursor: "pointer" };
