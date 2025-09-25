import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/*
- internships stored in localStorage key ims_internships
- provides search (by title/company) and filters: stipend min/max, duration
*/

const panel = { background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 6px 20px rgba(2,6,23,0.06)" };

export default function ViewInternships({ user }) {
  const [list, setList] = useState([]);
  const [q, setQ] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");
  const [minStipend, setMinStipend] = useState("");
  const [maxStipend, setMaxStipend] = useState("");
  const [durationFilter, setDurationFilter] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("ims_internships");
    if (raw) setList(JSON.parse(raw));
    else {
      // seed sample internships
      const seed = [
        { id: 1, title: "Frontend Intern", company: "TechX", duration: "2 months", stipend: 10000, criteria: "HTML, CSS, JS" },
        { id: 2, title: "Backend Intern", company: "DataSoft", duration: "3 months", stipend: 15000, criteria: "Python, DB" },
        { id: 3, title: "ML Intern", company: "AI Labs", duration: "6 months", stipend: 20000, criteria: "ML basics" }
      ];
      localStorage.setItem("ims_internships", JSON.stringify(seed));
      setList(seed);
    }
  }, []);

  const companies = Array.from(new Set(list.map(i => i.company)));

  const filtered = list.filter(item => {
    const matchesQ = q ? (item.title + " " + item.company + " " + (item.criteria||"")).toLowerCase().includes(q.toLowerCase()) : true;
    const matchesCompany = companyFilter ? item.company === companyFilter : true;
    const matchesDuration = durationFilter ? item.duration.toLowerCase().includes(durationFilter.toLowerCase()) : true;
    const matchesMin = minStipend ? item.stipend >= Number(minStipend) : true;
    const matchesMax = maxStipend ? item.stipend <= Number(maxStipend) : true;
    return matchesQ && matchesCompany && matchesDuration && matchesMin && matchesMax;
  });

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={panel}>
        <h2 style={{ margin: 0 }}>Available Internships</h2>
        <p style={{ color: "#64748b" }}>Search, filter and apply — students will be taken to payment after applying.</p>

        <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
          <input placeholder="Search by title, company, skills" value={q} onChange={e => setQ(e.target.value)} style={input} />
          <select value={companyFilter} onChange={e => setCompanyFilter(e.target.value)} style={input}>
            <option value="">All companies</option>
            {companies.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input placeholder="min stipend" value={minStipend} onChange={e => setMinStipend(e.target.value)} style={input} />
          <input placeholder="max stipend" value={maxStipend} onChange={e => setMaxStipend(e.target.value)} style={input} />
          <input placeholder="duration (e.g. 3 months)" value={durationFilter} onChange={e => setDurationFilter(e.target.value)} style={input} />
          <Link to="/dashboard" style={{ alignSelf: "center", color: "#0ea5e9" }}>Back to Dashboard</Link>
        </div>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {filtered.length === 0 ? <div style={panel}>No internships match your search</div> :
          filtered.map(i => (
            <div key={i.id} style={{ ...panel, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700 }}>{i.title} <span style={{ color: "#475569", fontWeight: 500 }}>@ {i.company}</span></div>
                <div style={{ color: "#475569", marginTop: 6 }}>{i.duration} • ₹{i.stipend} • {i.criteria}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Link to={`/apply/${i.id}`} style={applyBtn}>Apply</Link>
                <button onClick={() => {
                  const details = JSON.stringify(i, null, 2);
                  alert("Internship details:\n" + details);
                }} style={secondaryBtn}>Details</button>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

const input = { padding: 10, borderRadius: 8, border: "1px solid #e6eef7", minWidth: 160 };
const applyBtn = { background: "#059669", color: "#fff", padding: "8px 12px", borderRadius: 8, textDecoration: "none" };
const secondaryBtn = { background: "#e2e8f0", border: "none", padding: "8px 10px", borderRadius: 8, cursor: "pointer" };
