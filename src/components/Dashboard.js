import React from "react";
import { Link } from "react-router-dom";

/*
Shows role-specific quick links
*/

const card = { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 6px 20px rgba(2,6,23,0.06)" };

export default function Dashboard({ user }) {
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={card}>
        <h2 style={{ margin: 0 }}>Welcome, {user.name}!</h2>
        <p style={{ color: "#475569" }}>Role: <b>{user.role}</b></p>
      </div>

      {user.role === "student" ? (
        <>
          <div style={card}>
            <h3>Your actions</h3>
            <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
              <Link to="/internships" style={linkBtn}>Browse Internships</Link>
              <Link to="/upload" style={linkBtn}>Upload Documents</Link>
            </div>
          </div>
        </>
      ) : (
        <>
          <div style={card}>
            <h3>Company actions</h3>
            <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
              <Link to="/post" style={linkBtn}>Post Internship</Link>
              <Link to="/verify" style={linkBtn}>Verify Documents</Link>
              <Link to="/select" style={linkBtn}>Select Students</Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const linkBtn = { background: "#0369a1", color: "#fff", padding: "8px 12px", borderRadius: 8, textDecoration: "none" };
