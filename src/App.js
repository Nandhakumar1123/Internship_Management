import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// All components live inside src/components
import Header from "./components/Header";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ViewInternships from "./components/ViewInternships";
import ApplyInternship from "./components/ApplyInternship";
import Payment from "./components/Payment";
import Confirmation from "./components/Confirmation";
import UploadDocuments from "./components/UploadDocuments";
import PostInternship from "./components/PostInternship";
import VerifyDocuments from "./components/VerifyDocuments";
import SelectStudents from "./components/SelectStudents";

function App() {
  const [user, setUser] = useState(null);

  // restore session
  useEffect(() => {
    const s = localStorage.getItem("ims_current_user");
    if (s) setUser(JSON.parse(s));
  }, []);

  const handleLogin = (u) => {
    setUser(u);
    localStorage.setItem("ims_current_user", JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("ims_current_user");
  };

  return (
    <Router>
      <div
        style={{
          fontFamily: "Inter, Arial, sans-serif",
          background: "linear-gradient(to right, #eef2f3, #f5f7fa)",
          minHeight: "100vh",
        }}
      >
        {/* 🌟 Internal CSS for global styling & animations */}
        <style>{`
          body {
            margin: 0;
            background: linear-gradient(to right, #eef2f3, #f5f7fa);
          }
          h1, h2, h3 {
            font-family: 'Segoe UI', sans-serif;
            font-weight: 600;
            color: #1e293b;
          }
          button {
            cursor: pointer;
            transition: all 0.3s ease-in-out;
            border-radius: 8px;
          }
          button:hover {
            transform: scale(1.05);
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          }
          input, select {
            padding: 12px;
            border: 1px solid #d1d5db;
            border-radius: 10px;
            margin: 10px 0;
            width: 100%;
            transition: border 0.3s, box-shadow 0.3s;
            font-size: 15px;
          }
          input:focus, select:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 10px rgba(59,130,246,0.4);
          }
          .card {
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.1);
            padding: 24px;
            margin: 20px 0;
            transition: transform 0.3s, box-shadow 0.3s;
          }
          .card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 32px rgba(0,0,0,0.15);
          }
          .primary-btn {
            background: linear-gradient(90deg, #3b82f6, #0ea5e9);
            border: none;
            color: white;
            padding: 12px 20px;
            font-size: 16px;
            font-weight: 500;
          }
          .primary-btn:hover {
            background: linear-gradient(90deg, #2563eb, #0284c7);
          }
          .success-text {
            color: #16a34a;
            font-weight: bold;
          }
          /* ✨ Smooth fade animation */
          .fade-in {
            animation: fadeIn 0.7s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        {/* Header stays fixed */}
        <Header user={user} onLogout={handleLogout} />
        
        <main style={{ padding: 30, maxWidth: 1100, margin: "0 auto" }} className="fade-in">
          <Routes>
            <Route path="/" element={<Register />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route
              path="/dashboard"
              element={user ? <Dashboard user={user} /> : <Navigate to="/login" />}
            />
            <Route
              path="/internships"
              element={user ? <ViewInternships user={user} /> : <Navigate to="/login" />}
            />
            <Route
              path="/apply/:id"
              element={user ? <ApplyInternship user={user} /> : <Navigate to="/login" />}
            />
            <Route
              path="/payment/:id"
              element={user ? <Payment user={user} /> : <Navigate to="/login" />}
            />
            <Route
              path="/confirmation"
              element={user ? <Confirmation user={user} /> : <Navigate to="/login" />}
            />
            <Route
              path="/upload"
              element={user ? <UploadDocuments user={user} /> : <Navigate to="/login" />}
            />
            <Route
              path="/post"
              element={user ? <PostInternship user={user} /> : <Navigate to="/login" />}
            />
            <Route
              path="/verify"
              element={user ? <VerifyDocuments user={user} /> : <Navigate to="/login" />}
            />
            <Route
              path="/select"
              element={user ? <SelectStudents user={user} /> : <Navigate to="/login" />}
            />
            <Route
              path="*"
              element={<div style={{ padding: 40 }}>❌ Page not found</div>}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
