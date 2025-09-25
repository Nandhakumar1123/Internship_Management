import React, { useEffect, useState } from "react";

/*
- HR selects students from applications (ims_applications)
- On select -> mark status "Selected" and show notification
*/

const panel = {
  background: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  maxWidth: 900,
  margin: "24px auto",
  fontFamily: "Inter, Arial, sans-serif",
};

const appCard = {
  padding: 16,
  borderRadius: 10,
  border: "1px solid #e6eef7",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#f9fafb",
};

const selectBtn = {
  background: "#f59e0b",
  color: "#000",
  padding: "8px 14px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontWeight: 500,
};

export default function SelectStudents() {
  const [apps, setApps] = useState([]);
  const [interns, setInterns] = useState({});

  useEffect(() => {
    const rawApps = localStorage.getItem("ims_applications");
    const arr = rawApps ? JSON.parse(rawApps) : [];
    setApps(arr);

    const rawInterns = localStorage.getItem("ims_internships");
    const inps = rawInterns ? JSON.parse(rawInterns) : [];
    const map = {};
    inps.forEach(i => map[i.id] = i);
    setInterns(map);
  }, []);

  const finalize = (appId) => {
    const updated = apps.map(a =>
      a.id === appId ? { ...a, status: "Selected", selectedAt: new Date().toISOString() } : a
    );
    setApps(updated);
    localStorage.setItem("ims_applications", JSON.stringify(updated));
    alert("Student selected and notified (simulated) ✅");
  };

  return (
    <div style={panel}>
      <h2>Select Students</h2>
      <p style={{ color: "#64748b", marginBottom: 16 }}>Select students from applications for internships</p>

      {apps.length === 0 ? (
        <div style={{ color: "#64748b" }}>No applications yet.</div>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {apps.map(a => (
            <div key={a.id} style={appCard}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>
                  {a.studentEmail} — <span style={{ fontWeight: 500 }}>{interns[a.internshipId]?.title || "Internship"}</span>
                </div>
                <div style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
                  Applied: {new Date(a.paidAt).toLocaleString()}
                </div>
                <div style={{ fontSize: 13, color: "#475569", marginTop: 2 }}>
                  Status: <b>{a.status}</b>
                </div>
              </div>
              <div>
                {a.status !== "Selected" ? (
                  <button onClick={() => finalize(a.id)} style={selectBtn}>Select</button>
                ) : (
                  <div style={{ color: "#059669", fontWeight: 700 }}>Selected</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
