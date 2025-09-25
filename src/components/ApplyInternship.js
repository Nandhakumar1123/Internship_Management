import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const panel = {
  background: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
  fontFamily: "Inter, Arial, sans-serif",
};

const btnPrimary = {
  background: "#0ea5e9",
  color: "#fff",
  padding: "12px 16px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontWeight: 600,
  transition: "all 0.2s ease",
};

const btnPrimaryDisabled = {
  ...btnPrimary,
  background: "#94a3b8",
  cursor: "not-allowed",
};

export default function ApplyInternship({ user }) {
  const { id } = useParams();
  const [internship, setInternship] = useState(null);
  const [already, setAlready] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const raw = localStorage.getItem("ims_internships");
    const internships = raw ? JSON.parse(raw) : [];
    const found = internships.find(i => String(i.id) === id);
    setInternship(found || null);

    const appsRaw = localStorage.getItem("ims_applications");
    const apps = appsRaw ? JSON.parse(appsRaw) : [];
    const exists = apps.some(a => a.internshipId === Number(id) && a.studentEmail === user.email);
    setAlready(Boolean(exists));
  }, [id, user.email]);

  const handleProceedToPayment = () => {
    if (already) {
      alert("You already applied to this internship.");
      return;
    }
    navigate(`/payment/${id}`);
  };

  if (!internship) return <div style={panel}>Internship not found.</div>;

  return (
    <div style={panel}>
      <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>
        {internship.title} <span style={{ color: "#475569", fontWeight: 500 }}>@ {internship.company}</span>
      </h2>
      <p style={{ color: "#64748b", marginTop: 8 }}>
        {internship.duration} • ₹{internship.stipend} • {internship.criteria}
      </p>

      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button
          onClick={handleProceedToPayment}
          style={already ? btnPrimaryDisabled : btnPrimary}
          onMouseOver={e => { if (!already) e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseOut={e => { if (!already) e.currentTarget.style.transform = "translateY(0)"; }}
        >
          {already ? "Already Applied" : `Apply & Pay ₹${internship.stipend}`}
        </button>
        <Link to="/internships" style={{ alignSelf: "center", color: "#0ea5e9", fontWeight: 500 }}>Back to list</Link>
      </div>
    </div>
  );
}
