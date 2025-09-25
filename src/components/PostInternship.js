import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/*
- HR can post internships saved to ims_internships
- validation: required fields
*/

const panel = { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 6px 20px rgba(2,6,23,0.06)", maxWidth: 640, margin: "12px auto" };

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
      setErr("All fields required");
      return;
    }
    const raw = localStorage.getItem("ims_internships");
    const list = raw ? JSON.parse(raw) : [];
    const rec = { id: Date.now(), title, company, duration, stipend: Number(stipend), criteria };
    list.push(rec);
    localStorage.setItem("ims_internships", JSON.stringify(list));
    alert("Posted successfully");
    navigate("/internships");
  };

  return (
    <div style={panel}>
      <h3>Post Internship</h3>
      <form onSubmit={handlePost} style={{ display: "grid", gap: 10 }}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" style={input} />
        <input value={company} onChange={e => setCompany(e.target.value)} placeholder="Company" style={input} />
        <input value={duration} onChange={e => setDuration(e.target.value)} placeholder="Duration (e.g. 3 months)" style={input} />
        <input value={stipend} onChange={e => setStipend(e.target.value)} placeholder="Stipend (number)" style={input} />
        <input value={criteria} onChange={e => setCriteria(e.target.value)} placeholder="Criteria" style={input} />
        {err && <div style={{ color: "#ef4444" }}>{err}</div>}
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ background: "#059669", color: "#fff", padding: "8px 12px", borderRadius: 8 }}>Post</button>
        </div>
      </form>
    </div>
  );
}

const input = { padding: 10, borderRadius: 8, border: "1px solid #e6eef7" };
