import React, { useState } from "react";

const panel = {
  background: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  maxWidth: 600,
  margin: "24px auto",
  fontFamily: "Inter, Arial, sans-serif",
};

const fileInputWrapper = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginTop: 12,
};

const fileLabel = {
  padding: "8px 12px",
  background: "#0ea5e9",
  color: "#fff",
  borderRadius: 8,
  cursor: "pointer",
};

const uploadBtn = {
  marginTop: 16,
  padding: "10px 16px",
  background: "#059669",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
};

const noteStyle = (success) => ({
  marginTop: 12,
  color: success ? "#059669" : "#ef4444",
  fontWeight: 500,
});

export default function UploadDocuments({ user }) {
  const [file, setFile] = useState(null);
  const [note, setNote] = useState("");

  const handleUpload = () => {
    if (!file) {
      setNote("Select a file first");
      return;
    }
    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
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
    const rec = {
      id: Date.now(),
      studentEmail: user.email,
      name: user.name,
      filename: file.name,
      uploadedAt: new Date().toISOString(),
    };
    docs.push(rec);
    localStorage.setItem("ims_documents", JSON.stringify(docs));
    setNote("Uploaded successfully ✅");
    setFile(null);
  };

  return (
    <div style={panel}>
      <h2>Upload Documents</h2>
      <p style={{ color: "#475569" }}>Upload your resume or supporting documents (PDF/DOC/DOCX, max 2MB)</p>

      <div style={fileInputWrapper}>
        <label style={fileLabel}>
          {file ? file.name : "Choose file"}
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            style={{ display: "none" }}
          />
        </label>
      </div>

      <button onClick={handleUpload} style={uploadBtn}>Upload</button>

      {note && <div style={noteStyle(note.includes("success"))}>{note}</div>}
    </div>
  );
}
