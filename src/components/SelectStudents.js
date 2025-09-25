import React, { useEffect, useState } from "react";

/*
- HR selects students from applications (ims_applications)
- On select -> mark status "Selected" and (optionally) create notification (simple alert)
*/

const panel = { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 6px 20px rgba(2,6,23,0.06)", maxWidth: 900, margin: "12px auto" };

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
    const updated = apps.map(a => a.id === appId ? { ...a, status: "Selected", selectedAt: new Date().toISOString() } : a);
    setApps(updated);
    localStorage.setItem("ims_applications", JSON.stringify(updated));
    alert("Student selected and notified (simulated).");
  };

  return (
    <div style={panel}>
      <h3>Select Students</h3>
      {apps.length === 0 ? <div>No applications yet.</div> : (
        <div style={{ display: "grid", gap: 12 }}>
          {apps.map(a => (
            <div key={a.id} style={{ padding: 12, borderRadius: 8, border: "1px solid #e6eef7", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700 }}>{a.studentEmail} — {interns[a.internshipId]?.title || "Internship"}</div>
                <div style={{ color: "#64748b", fontSize: 13 }}>Applied: {new Date(a.paidAt).toLocaleString()}</div>
                <div style={{ fontSize: 13, color: "#475569" }}>Status: <b>{a.status}</b></div>
              </div>
              <div>
                {a.status !== "Selected" ? (
                  <button onClick={() => finalize(a.id)} style={{ background: "#f59e0b", color: "#000", padding: "8px 12px", borderRadius: 8 }}>Select</button>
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
