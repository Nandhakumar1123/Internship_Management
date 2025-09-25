import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header({ user, onLogout }) {
  const navStyle = {
    background: "#0f172a",
    color: "#fff",
    padding: "12px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  };
  const linkStyle = { color: "#cbd5e1", marginRight: 12, textDecoration: "none" };
  const brand = { fontWeight: 700, color: "#fff", fontSize: 18 };

  const navigate = useNavigate();
  const logout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <header style={navStyle}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={brand}>InternshipHub</div>
        <nav style={{ marginLeft: 18 }}>
          <Link to="/internships" style={linkStyle}>Internships</Link>
          {user?.role === "company" && <Link to="/post" style={linkStyle}>Post</Link>}
          {user && <Link to="/dashboard" style={linkStyle}>Dashboard</Link>}
        </nav>
      </div>

      <div>
        {!user ? (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/" style={linkStyle}>Register</Link>
          </>
        ) : (
          <>
            <span style={{ marginRight: 12, color: "#e2e8f0" }}>{user.name} ({user.role})</span>
            <button onClick={logout} style={{ background: "#ef4444", color: "#fff", padding: "6px 10px", border: "none", borderRadius: 6, cursor: "pointer" }}>
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
