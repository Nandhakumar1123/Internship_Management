import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const container = {
  maxWidth: 640,
  margin: "24px auto",
  background: "#fff",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  fontFamily: "Inter, Arial, sans-serif",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
};

const input = { padding: 12, borderRadius: 8, border: "1px solid #e6eef7", width: "100%", boxSizing: "border-box" };
const err = { color: "#ef4444", fontSize: 13, marginTop: 6 };
const payBtn = {
  background: "linear-gradient(90deg, #10b981, #059669)",
  color: "#fff",
  border: "none",
  padding: "12px 16px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
  transition: "all 0.2s ease",
};
const cancelBtn = {
  background: "#f1f5f9",
  border: "none",
  padding: "12px 16px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 500,
  color: "#475569",
  transition: "all 0.2s ease",
};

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
    if (!/^\d{12,19}$/.test(cardNo.replace(/\s+/g, ""))) e.cardNo = "Card number should be 12-19 digits";
    if (!/^\d{2}\/\d{2}$/.test(exp)) e.exp = "Expiry should be MM/YY";
    if (!/^\d{3,4}$/.test(cvv)) e.cvv = "CVV invalid";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = (ev) => {
    ev.preventDefault();
    if (!validate()) return;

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

    navigate("/confirmation", { state: { application: app, internship } });
  };

  if (!internship) return <div style={container}>Internship not found.</div>;

  return (
    <div style={container}>
      <h2 style={{ margin: 0, fontWeight: 700 }}>{internship.title} @ {internship.company}</h2>
      <p style={{ color: "#64748b", marginTop: 6 }}>Amount: ₹{internship.stipend}</p>

      <form onSubmit={handlePay} style={{ display: "grid", gap: 14, marginTop: 12 }}>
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

        <div style={{ display: "flex", gap: 12 }}>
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

        <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
          <button
            type="submit"
            style={payBtn}
            onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            Pay ₹{internship.stipend}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            style={cancelBtn}
            onMouseOver={e => e.currentTarget.style.background = "#e2e8f0"}
            onMouseOut={e => e.currentTarget.style.background = "#f1f5f9"}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
