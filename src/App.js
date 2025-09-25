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
      <div style={{ fontFamily: "Inter, Arial, sans-serif", background: "#f5f7fb", minHeight: "100vh" }}>
        <Header user={user} onLogout={handleLogout} />
        <main style={{ padding: 20, maxWidth: 1100, margin: "0 auto" }}>
          <Routes>
            <Route path="/" element={<Register />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} />
            <Route path="/internships" element={user ? <ViewInternships user={user} /> : <Navigate to="/login" />} />
            <Route path="/apply/:id" element={user ? <ApplyInternship user={user} /> : <Navigate to="/login" />} />
            <Route path="/payment/:id" element={user ? <Payment user={user} /> : <Navigate to="/login" />} />
            <Route path="/confirmation" element={user ? <Confirmation user={user} /> : <Navigate to="/login" />} />
            <Route path="/upload" element={user ? <UploadDocuments user={user} /> : <Navigate to="/login" />} />
            <Route path="/post" element={user ? <PostInternship user={user} /> : <Navigate to="/login" />} />
            <Route path="/verify" element={user ? <VerifyDocuments user={user} /> : <Navigate to="/login" />} />
            <Route path="/select" element={user ? <SelectStudents user={user} /> : <Navigate to="/login" />} />
            <Route path="*" element={<div style={{padding:40}}>Page not found</div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
