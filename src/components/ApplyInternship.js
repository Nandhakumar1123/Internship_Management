import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

/*
- Shows internship detail and Apply button
- Checks if student already applied
- On Apply -> redirect to /payment/:id
- applications stored in localStorage key ims_applications
*/

const panel = { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 6px 20px rgba(2,6,23,0.06)" };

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
      <h2 style={{ margin: 0 }}>{internship.title} <span style={{ color: "#475569", fontWeight: 500 }}>@ {internship.company}</span></h2>
      <p style={{ color: "#64748b" }}>{internship.duration} • ₹{internship.stipend} • {internship.criteria}</p>
      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
        <button onClick={handleProceedToPayment} style={{ background: "#0ea5e9", color: "#fff", padding: "10px 14px", borderRadius: 8 }}>
          {already ? "Already Applied" : `Apply & Pay ₹${internship.stipend}`}
        </button>
        <Link to="/internships" style={{ alignSelf: "center", color: "#0ea5e9" }}>Back to list</Link>
      </div>
    </div>
  );
}
