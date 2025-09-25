import React, { useEffect, useState } from "react";

/*
- HR can view uploaded documents (ims_documents) and mark Verified / Rejected
- stores status in ims_documents_status as {docId, status, by}
*/

const panel = { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 6px 20px rgba(2,6,23,0.06)", maxWidth: 900, margin: "12px auto" };

export default function VerifyDocuments({ user }) {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("ims_documents");
    const d = raw ? JSON.parse(raw) : [];
    setDocs(d);
  }, []);

  const setStatus = (docId, status) => {
    const key = "ims_documents_status";
    const raw = localStorage.getItem(key);
    const arr = raw ? JSON.parse(raw) : [];
    arr.push({ docId, status, by: user.name, at: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(arr));
    alert("Set status: " + status);
  };

  return (
    <div style={panel}>
      <h3>Verify Documents</h3>
      <p style={{ color: "#64748b" }}>Uploaded documents by students</p>
      {docs.length === 0 ? <div>No documents uploaded yet.</div> : (
        <div style={{ display: "grid", gap: 12 }}>
          {docs.map(d => (
            <div key={d.id} style={{ padding: 12, borderRadius: 8, border: "1px solid #e6eef7", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700 }}>{d.name} — {d.filename}</div>
                <div style={{ color: "#64748b", fontSize: 13 }}>Uploaded: {new Date(d.uploadedAt).toLocaleString()}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setStatus(d.id, "Verified")} style={{ background: "#059669", color: "#fff", padding: "8px 12px", borderRadius: 8 }}>Verify</button>
                <button onClick={() => setStatus(d.id, "Rejected")} style={{ background: "#ef4444", color: "#fff", padding: "8px 12px", borderRadius: 8 }}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
