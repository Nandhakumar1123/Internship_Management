import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

/*
- Stores users in localStorage key: ims_users (array)
- Simple validation: required, password min length, email format
*/

const container = {
  maxWidth: 700,
  margin: "24px auto",
  background: "#fff",
  padding: 20,
  borderRadius: 10,
  boxShadow: "0 6px 20px rgba(2,6,23,0.08)"
};

export default function Register() {
  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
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
    // duplicate email check
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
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
      <h2 style={{ margin: 0 }}>Register</h2>
      <p style={{ color: "#64748b" }}>Create a new account (Student or Company/HR)</p>
      <form onSubmit={handleRegister} style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "flex", gap: 12 }}>
          <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <input type="radio" checked={role === "student"} onChange={() => setRole("student")} /> Student
          </label>
          <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <input type="radio" checked={role === "company"} onChange={() => setRole("company")} /> Company / HR
          </label>
        </div>

        <div>
          <input placeholder="Full name" value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
          {errors.name && <div style={err}>{errors.name}</div>}
        </div>

        <div>
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} />
          {errors.email && <div style={err}>{errors.email}</div>}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <div>
            <input type="password" placeholder="Password (min 6)" value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} />
            {errors.password && <div style={err}>{errors.password}</div>}
          </div>
          <div>
            <input type="password" placeholder="Confirm password" value={confirm} onChange={e => setConfirm(e.target.value)} style={inputStyle} />
            {errors.confirm && <div style={err}>{errors.confirm}</div>}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button style={primaryBtn}>Register</button>
          <Link to="/login" style={{ alignSelf: "center", color: "#0ea5e9" }}>Already have an account? Login</Link>
        </div>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #e2e8f0",
  boxSizing: "border-box"
};
const err = { color: "#ef4444", fontSize: 13, marginTop: 6 };
const primaryBtn = { background: "#0ea5e9", border: "none", color: "#fff", padding: "10px 14px", borderRadius: 8, cursor: "pointer" };
