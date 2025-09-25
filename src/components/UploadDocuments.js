import React, { useState } from "react";

/*
- Student uploads resume/documents
- Stored in localStorage under ims_documents as {id, studentEmail, name, filename, uploadedAt}
- Basic file type & size check (max 2MB)
*/

const panel = { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 6px 20px rgba(2,6,23,0.06)", maxWidth: 640, margin: "12px auto" };

export default function UploadDocuments({ user }) {
  const [file, setFile] = useState(null);
  const [note, setNote] = useState("");

  const handleUpload = () => {
    if (!file) {
      setNote("Select a file first");
      return;
    }
    const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(file.type)) {
      setNote("Invalid file type — use PDF/DOC/DOCX");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setNote("File too large. Max 2MB");
      return;
    }
    const docsRaw = localStorage.getItem("ims_documents");
    const docs = docsRaw ? JSON.parse(docsRaw) : [];
    const rec = { id: Date.now(), studentEmail: user.email, name: user.name, filename: file.name, uploadedAt: new Date().toISOString() };
    docs.push(rec);
    localStorage.setItem("ims_documents", JSON.stringify(docs));
    setNote("Uploaded successfully ✅");
    setFile(null);
  };

  return (
    <div style={panel}>
      <h3>Upload Documents</h3>
      <div style={{ marginTop: 8 }}>
        <input type="file" onChange={e => setFile(e.target.files?.[0] ?? null)} />
      </div>
      <div style={{ marginTop: 10 }}>
        <button onClick={handleUpload} style={{ background: "#0ea5e9", color: "#fff", padding: "8px 12px", borderRadius: 8 }}>Upload</button>
      </div>
      {note && <div style={{ marginTop: 10, color: note.includes("success") ? "#059669" : "#ef4444" }}>{note}</div>}
    </div>
  );
}
