import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const panel = {
  background: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  maxWidth: 640,
  margin: "24px auto",
  fontFamily: "Inter, Arial, sans-serif",
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 8,
  border: "1px solid #e6eef7",
  boxSizing: "border-box",
};

const postBtn = {
  background: "#059669",
  color: "#fff",
  padding: "10px 16px",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
};

const errStyle = { color: "#ef4444", marginTop: 6, fontWeight: 500 };

export default function PostInternship({ user }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState(user?.name || "");
  const [duration, setDuration] = useState("");
  const [stipend, setStipend] = useState("");
  const [criteria, setCriteria] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handlePost = (ev) => {
    ev.preventDefault();
    setErr("");
    if (!title.trim() || !company.trim() || !duration.trim() || !stipend) {
      setErr("All fields are required");
      return;
    }
    const raw = localStorage.getItem("ims_internships");
    const list = raw ? JSON.parse(raw) : [];
    const rec = { id: Date.now(), title, company, duration, stipend: Number(stipend), criteria };
    list.push(rec);
    localStorage.setItem("ims_internships", JSON.stringify(list));
    alert("Internship posted successfully ✅");
    navigate("/internships");
  };

  return (
    <div style={panel}>
      <h2>Post Internship</h2>
      <p style={{ color: "#475569", marginBottom: 12 }}>Fill in internship details for students to apply</p>
      <form onSubmit={handlePost} style={{ display: "grid", gap: 12 }}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" style={inputStyle} />
        <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" style={inputStyle} />
        <input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="Duration (e.g. 3 months)" style={inputStyle} />
        <input value={stipend} onChange={(e) => setStipend(e.target.value)} placeholder="Stipend (number)" style={inputStyle} />
        <input value={criteria} onChange={(e) => setCriteria(e.target.value)} placeholder="Criteria" style={inputStyle} />
        {err && <div style={errStyle}>{err}</div>}
        <button type="submit" style={postBtn}>Post Internship</button>
      </form>
    </div>
  );
}
