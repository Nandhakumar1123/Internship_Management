import React, { useEffect, useState } from "react";

/*
- HR can view uploaded documents (ims_documents) and mark Verified / Rejected
- stores status in ims_documents_status as {docId, status, by, at}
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

const docCard = {
  padding: 16,
  borderRadius: 10,
  border: "1px solid #e6eef7",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#f9fafb",
};

const verifyBtn = {
  background: "#059669",
  color: "#fff",
  padding: "8px 14px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontWeight: 500,
};

const rejectBtn = {
  background: "#ef4444",
  color: "#fff",
  padding: "8px 14px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontWeight: 500,
};

const infoStyle = { color: "#475569", fontSize: 13, marginTop: 4 };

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
    alert(`Document ${status} ✅`);
  };

  return (
    <div style={panel}>
      <h2>Verify Documents</h2>
      <p style={{ color: "#64748b", marginBottom: 16 }}>Uploaded documents by students</p>
      {docs.length === 0 ? (
        <div style={{ color: "#64748b" }}>No documents uploaded yet.</div>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {docs.map(d => (
            <div key={d.id} style={docCard}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{d.name} — <span style={{ fontWeight: 500 }}>{d.filename}</span></div>
                <div style={infoStyle}>Uploaded: {new Date(d.uploadedAt).toLocaleString()}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setStatus(d.id, "Verified")} style={verifyBtn}>Verify</button>
                <button onClick={() => setStatus(d.id, "Rejected")} style={rejectBtn}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
