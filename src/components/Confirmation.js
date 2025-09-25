import React from "react";
import { useLocation, Link } from "react-router-dom";

const container = {
  maxWidth: 600,
  margin: "24px auto",
  background: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  fontFamily: "Inter, Arial, sans-serif",
  textAlign: "center",
};

const badge = {
  fontSize: 48,
  color: "#10b981",
  marginBottom: 12,
};

const infoRow = {
  marginTop: 10,
  textAlign: "left",
  background: "#f1f5f9",
  padding: 12,
  borderRadius: 8,
};

const btn = {
  display: "inline-block",
  marginTop: 16,
  padding: "10px 16px",
  borderRadius: 8,
  textDecoration: "none",
  color: "#fff",
  background: "#0ea5e9",
  fontWeight: 600,
  transition: "all 0.2s ease",
};

export default function Confirmation() {
  const { state } = useLocation();
  const app = state?.application;
  const internship = state?.internship;

  if (!app) {
    return (
      <div style={container}>
        <h3>No confirmation data</h3>
        <Link to="/dashboard" style={btn}>Go to dashboard</Link>
      </div>
    );
  }

  return (
    <div style={container}>
      <div style={badge}>✅</div>
      <h2 style={{ margin: 0 }}>Payment Successful</h2>
      <p style={{ color: "#475569" }}>Your application has been recorded.</p>

      <div style={{ marginTop: 16 }}>
        <div style={infoRow}><b>Internship:</b> {internship?.title} @ {internship?.company}</div>
        <div style={infoRow}><b>Amount Paid:</b> ₹{app.paidAmount}</div>
        <div style={infoRow}><b>Paid at:</b> {new Date(app.paidAt).toLocaleString()}</div>
        <div style={infoRow}><b>Application ID:</b> {app.id}</div>
      </div>

      <div style={{ marginTop: 24, display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
        <Link to="/internships" style={btn}>Browse More Internships</Link>
        <Link to="/dashboard" style={btn}>Go to Dashboard</Link>
      </div>
    </div>
  );
}
