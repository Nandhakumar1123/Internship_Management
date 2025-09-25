import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const container = {
  maxWidth: 520,
  margin: "40px auto",
  background: "#fff",
  padding: 30,
  borderRadius: 12,
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  fontFamily: "Inter, Arial, sans-serif",
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 8,
  border: "1px solid #cbd5e1",
  boxSizing: "border-box",
  fontSize: 15,
  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
};

const inputFocus = {
  borderColor: "#0ea5e9",
  boxShadow: "0 0 0 2px rgba(14,165,233,0.2)",
};

const btn = {
  background: "linear-gradient(90deg,#0ea5e9,#3b82f6)",
  border: "none",
  color: "#fff",
  padding: "12px 18px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 15,
  transition: "transform 0.2s ease, background 0.3s ease",
};

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [focus, setFocus] = useState({});
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErr("");
    const raw = localStorage.getItem("ims_users");
    const users = raw ? JSON.parse(raw) : [];
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password
    );
    if (!found) {
      setErr("Invalid credentials");
      return;
    }
    const sessionUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
    };
    onLogin(sessionUser);
    navigate("/dashboard");
  };

  return (
    <div style={container}>
      <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>Login</h2>
      <p style={{ color: "#64748b", marginBottom: 20 }}>
        Use your registered email & password
      </p>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setFocus({ ...focus, email: true })}
          onBlur={() => setFocus({ ...focus, email: false })}
          style={{ ...inputStyle, ...(focus.email ? inputFocus : {}) }}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onFocus={() => setFocus({ ...focus, password: true })}
          onBlur={() => setFocus({ ...focus, password: false })}
          style={{ ...inputStyle, ...(focus.password ? inputFocus : {}) }}
        />
        {err && <div style={{ color: "#ef4444", fontSize: 13 }}>{err}</div>}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button
            type="submit"
            style={btn}
            onMouseOver={(e) =>
              (e.target.style.background =
                "linear-gradient(90deg,#3b82f6,#0ea5e9)")
            }
            onMouseOut={(e) =>
              (e.target.style.background =
                "linear-gradient(90deg,#0ea5e9,#3b82f6)")
            }
            onMouseDown={(e) => (e.target.style.transform = "scale(0.97)")}
            onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
          >
            Login
          </button>
          <Link
            to="/"
            style={{ color: "#0ea5e9", fontWeight: 500, fontSize: 14 }}
          >
            Register
          </Link>
        </div>
      </form>
    </div>
  );
}
