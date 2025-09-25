import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const container = {
  maxWidth: 700,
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

const err = { color: "#ef4444", fontSize: 13, marginTop: 6 };
const primaryBtn = {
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

export default function Register() {
  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [focus, setFocus] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Email invalid";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Min 6 chars";
    if (password !== confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const raw = localStorage.getItem("ims_users");
    const users = raw ? JSON.parse(raw) : [];
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      setErrors({ email: "Email already registered" });
      return;
    }
    const user = { id: Date.now(), name, email, password, role };
    users.push(user);
    localStorage.setItem("ims_users", JSON.stringify(users));
    alert("Registration successful — Please login");
    navigate("/login");
  };

  return (
    <div style={container}>
      <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>Register</h2>
      <p style={{ color: "#64748b", marginBottom: 20 }}>
        Create a new account (Student or Company/HR)
      </p>
      <form onSubmit={handleRegister} style={{ display: "grid", gap: 18 }}>
        <div style={{ display: "flex", gap: 20 }}>
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="radio"
              checked={role === "student"}
              onChange={() => setRole("student")}
            />
            Student
          </label>
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="radio"
              checked={role === "company"}
              onChange={() => setRole("company")}
            />
            Company / HR
          </label>
        </div>

        <div>
          <input
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={() => setFocus({ ...focus, name: true })}
            onBlur={() => setFocus({ ...focus, name: false })}
            style={{ ...inputStyle, ...(focus.name ? inputFocus : {}) }}
          />
          {errors.name && <div style={err}>{errors.name}</div>}
        </div>

        <div>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocus({ ...focus, email: true })}
            onBlur={() => setFocus({ ...focus, email: false })}
            style={{ ...inputStyle, ...(focus.email ? inputFocus : {}) }}
          />
          {errors.email && <div style={err}>{errors.email}</div>}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <input
              type="password"
              placeholder="Password (min 6)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocus({ ...focus, password: true })}
              onBlur={() => setFocus({ ...focus, password: false })}
              style={{ ...inputStyle, ...(focus.password ? inputFocus : {}) }}
            />
            {errors.password && <div style={err}>{errors.password}</div>}
          </div>
          <div>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              onFocus={() => setFocus({ ...focus, confirm: true })}
              onBlur={() => setFocus({ ...focus, confirm: false })}
              style={{ ...inputStyle, ...(focus.confirm ? inputFocus : {}) }}
            />
            {errors.confirm && <div style={err}>{errors.confirm}</div>}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button
            type="submit"
            style={primaryBtn}
            onMouseOver={(e) =>
              (e.target.style.background = "linear-gradient(90deg,#3b82f6,#0ea5e9)")
            }
            onMouseOut={(e) =>
              (e.target.style.background = "linear-gradient(90deg,#0ea5e9,#3b82f6)")
            }
            onMouseDown={(e) => (e.target.style.transform = "scale(0.97)")}
            onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
          >
            Register
          </button>
          <Link
            to="/login"
            style={{ color: "#0ea5e9", fontWeight: 500, fontSize: 14 }}
          >
            Already have an account? Login
          </Link>
        </div>
      </form>
    </div>
  );
}
