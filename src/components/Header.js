import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header({ user, onLogout }) {
  const navStyle = {
    background: "linear-gradient(90deg, #1e3a8a, #0f172a)",
    color: "#fff",
    padding: "14px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const brand = {
    fontWeight: 800,
    color: "#fff",
    fontSize: 22,
    letterSpacing: "1px",
    cursor: "pointer",
  };

  const navLinks = {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  };

  const linkStyle = {
    color: "#cbd5e1",
    textDecoration: "none",
    fontSize: 16,
    fontWeight: 500,
    transition: "color 0.3s ease",
  };

  const hoverStyle = {
    color: "#38bdf8", // cyan accent on hover
  };

  const buttonStyle = {
    background: "linear-gradient(90deg,#ef4444,#dc2626)",
    color: "#fff",
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 15,
    transition: "transform 0.2s ease, background 0.3s ease",
  };

  const navigate = useNavigate();
  const logout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <header style={navStyle}>
      {/* Brand + Links */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div style={brand}>InternshipHub</div>
        <nav style={navLinks}>
          <Link
            to="/internships"
            style={linkStyle}
            onMouseOver={(e) => (e.target.style.color = hoverStyle.color)}
            onMouseOut={(e) => (e.target.style.color = linkStyle.color)}
          >
            Internships
          </Link>
          {user?.role === "company" && (
            <Link
              to="/post"
              style={linkStyle}
              onMouseOver={(e) => (e.target.style.color = hoverStyle.color)}
              onMouseOut={(e) => (e.target.style.color = linkStyle.color)}
            >
              Post
            </Link>
          )}
          {user && (
            <Link
              to="/dashboard"
              style={linkStyle}
              onMouseOver={(e) => (e.target.style.color = hoverStyle.color)}
              onMouseOut={(e) => (e.target.style.color = linkStyle.color)}
            >
              Dashboard
            </Link>
          )}
        </nav>
      </div>

      {/* Right side: User / Auth */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {!user ? (
          <>
            <Link
              to="/login"
              style={linkStyle}
              onMouseOver={(e) => (e.target.style.color = hoverStyle.color)}
              onMouseOut={(e) => (e.target.style.color = linkStyle.color)}
            >
              Login
            </Link>
            <Link
              to="/"
              style={linkStyle}
              onMouseOver={(e) => (e.target.style.color = hoverStyle.color)}
              onMouseOut={(e) => (e.target.style.color = linkStyle.color)}
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <span style={{ color: "#e2e8f0", fontSize: 15, fontWeight: 500 }}>
              {user.name} <span style={{ color: "#38bdf8" }}>({user.role})</span>
            </span>
            <button
              onClick={logout}
              style={buttonStyle}
              onMouseOver={(e) =>
                (e.target.style.background = "linear-gradient(90deg,#f87171,#dc2626)")
              }
              onMouseOut={(e) =>
                (e.target.style.background = "linear-gradient(90deg,#ef4444,#dc2626)")
              }
              onMouseDown={(e) => (e.target.style.transform = "scale(0.95)")}
              onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
