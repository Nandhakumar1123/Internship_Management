import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

/*
- Dummy card payment form with validation
- On success: create application record in ims_applications {id, internshipId, studentEmail, paidAt, status}
- Then redirect to /confirmation
*/

const container = { maxWidth: 640, margin: "12px auto", background: "#fff", padding: 18, borderRadius: 10, boxShadow: "0 6px 20px rgba(2,6,23,0.06)" };

export default function Payment({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [internship, setInternship] = useState(null);

  const [cardName, setCardName] = useState("");
  const [cardNo, setCardNo] = useState("");
  const [exp, setExp] = useState("");
  const [cvv, setCvv] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const raw = localStorage.getItem("ims_internships");
    const internships = raw ? JSON.parse(raw) : [];
    setInternship(internships.find(i => String(i.id) === id) || null);
  }, [id]);

  const validate = () => {
    const e = {};
    if (!cardName.trim()) e.cardName = "Name on card required";
    if (!/^\d{12,19}$/.test(cardNo.replace(/\s+/g, ""))) e.cardNo = "Card number should be 12-19 digits (fake)";
    if (!/^\d{2}\/\d{2}$/.test(exp)) e.exp = "Expiry should be MM/YY";
    if (!/^\d{3,4}$/.test(cvv)) e.cvv = "CVV invalid";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    // record application
    const rawApps = localStorage.getItem("ims_applications");
    const apps = rawApps ? JSON.parse(rawApps) : [];
    const already = apps.some(a => a.internshipId === Number(id) && a.studentEmail === user.email);
    if (already) {
      alert("You already applied.");
      navigate("/dashboard");
      return;
    }
    const app = {
      id: Date.now(),
      internshipId: Number(id),
      studentEmail: user.email,
      paidAmount: internship?.stipend || 0,
      paidAt: new Date().toISOString(),
      status: "Applied",
      paymentInfo: { cardName: cardName.replace(/\s+/g, " "), last4: cardNo.slice(-4) }
    };
    apps.push(app);
    localStorage.setItem("ims_applications", JSON.stringify(apps));
    // redirect to confirmation
    navigate("/confirmation", { state: { application: app, internship } });
  };

  if (!internship) return <div style={container}>Internship not found.</div>;

  return (
    <div style={container}>
      <h2>Payment for: {internship.title} @ {internship.company}</h2>
      <p style={{ color: "#64748b" }}>Amount: ₹{internship.stipend}</p>

      <form onSubmit={handlePay} style={{ display: "grid", gap: 10 }}>
        <div>
          <label style={{ fontSize: 13 }}>Name on card</label>
          <input value={cardName} onChange={e => setCardName(e.target.value)} style={input} />
          {errors.cardName && <div style={err}>{errors.cardName}</div>}
        </div>

        <div>
          <label style={{ fontSize: 13 }}>Card number</label>
          <input value={cardNo} onChange={e => setCardNo(e.target.value)} style={input} placeholder="1234123412341234" />
          {errors.cardNo && <div style={err}>{errors.cardNo}</div>}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 13 }}>Expiry (MM/YY)</label>
            <input value={exp} onChange={e => setExp(e.target.value)} style={input} placeholder="09/26" />
            {errors.exp && <div style={err}>{errors.exp}</div>}
          </div>
          <div style={{ width: 120 }}>
            <label style={{ fontSize: 13 }}>CVV</label>
            <input value={cvv} onChange={e => setCvv(e.target.value)} style={input} placeholder="123" />
            {errors.cvv && <div style={err}>{errors.cvv}</div>}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button style={payBtn}>Pay ₹{internship.stipend}</button>
          <button type="button" onClick={() => navigate(-1)} style={cancelBtn}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

const input = { padding: 10, borderRadius: 8, border: "1px solid #e6eef7", width: "100%" };
const err = { color: "#ef4444", fontSize: 13, marginTop: 6 };
const payBtn = { background: "#059669", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8, cursor: "pointer" };
const cancelBtn = { background: "#e2e8f0", border: "none", padding: "10px 12px", borderRadius: 8, cursor: "pointer" };
