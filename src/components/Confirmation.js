import React from "react";
import { useLocation, Link } from "react-router-dom";

const panel = { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 6px 20px rgba(2,6,23,0.06)" };

export default function Confirmation() {
  const { state } = useLocation();
  const app = state?.application;
  const internship = state?.internship;

  if (!app) {
    return (
      <div style={panel}>
        <h3>No confirmation data</h3>
        <Link to="/dashboard" style={{ color: "#0ea5e9" }}>Go dashboard</Link>
      </div>
    );
  }

  return (
    <div style={panel}>
      <h2>Payment Successful ✅</h2>
      <p style={{ color: "#475569" }}>Application recorded.</p>

      <div style={{ marginTop: 12 }}>
        <div><b>Internship:</b> {internship?.title} @ {internship?.company}</div>
        <div><b>Amount:</b> ₹{app.paidAmount}</div>
        <div><b>Paid at:</b> {new Date(app.paidAt).toLocaleString()}</div>
        <div><b>Application ID:</b> {app.id}</div>
      </div>

      <div style={{ marginTop: 12 }}>
        <Link to="/internships" style={{ marginRight: 12, color: "#0ea5e9" }}>Browse more</Link>
        <Link to="/dashboard" style={{ color: "#0ea5e9" }}>Go to dashboard</Link>
      </div>
    </div>
  );
}
