import React from "react";
import { Link } from "react-router-dom";

const container = {
  maxWidth: 1000,
  margin: "24px auto",
  fontFamily: "Inter, Arial, sans-serif",
  display: "grid",
  gap: 20,
};

const welcomeCard = {
  background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
  color: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
};

const actionCard = {
  background: "#fff",
  padding: 20,
  borderRadius: 12,
  boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
  display: "flex",
  flexDirection: "column",
  gap: 12,
};

const linkBtn = {
  background:"black",
  color: "#fff",
  padding: "12px 16px",
  borderRadius: 8,
  textDecoration: "none",
  fontWeight: 500,
  textAlign: "center",
  transition: "0.2s",
};

const linkHover = {
  background: "#0284c7",
};

export default function Dashboard({ user }) {
  return (
    <div style={container}>
      {/* Welcome Card */}
      <div style={welcomeCard}>
        <h1 style={{ margin: 0 }}>Welcome, {user.name}!</h1>
        <p style={{ marginTop: 4, fontSize: 16 }}>
          Role: <b>{user.role}</b>
        </p>
      </div>

      {/* Actions for Students */}
      {user.role === "student" && (
        <div style={actionCard}>
          <h2 style={{ margin: 0 }}>Student Actions</h2>
          <div style={{ display: "grid", gap: 12, marginTop: 10 }}>
            <Link to="/internships" style={linkBtn}>Browse Internships</Link>
            <Link to="/upload" style={linkBtn}>Upload Documents</Link>
          </div>
        </div>
      )}

      {/* Actions for HR / Company */}
      {user.role === "company" && (
        <div style={actionCard}>
          <h2 style={{ margin: 0 }}>Company Actions</h2>
          <div style={{ display: "grid", gap: 12, marginTop: 10 }}>
            <Link to="/post" style={linkBtn}>Post Internship</Link>
            <Link to="/verify" style={linkBtn}>Verify Documents</Link>
            <Link to="/select" style={linkBtn}>Select Students</Link>
          </div>
        </div>
      )}
    </div>
  );
}
