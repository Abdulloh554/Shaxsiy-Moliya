import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateTransaction } from "../hooks/useTransactions.js";
import "../App.css";

const CATEGORIES = [
  { id: "ozuq-ovqat", label: "Oziq-ovqat", icon: "🍽" },
  { id: "transport", label: "Transport", icon: "🚗" },
  { id: "kommunal", label: "Kommunal", icon: "💡" },
  { id: "kungilochar", label: "Ko'ngilochar", icon: "🎬" },
  { id: "kiyim-kechak", label: "Kiyim-kechak", icon: "👕" },
  { id: "sogliq", label: "Sog'liq", icon: "💊" },
  { id: "talim", label: "Ta'lim", icon: "📚" },
  { id: "uy-joy", label: "Uy-joy", icon: "🏠" },
  { id: "boshqa", label: "Boshqa", icon: "📦" },
];

function formatAmount(val) {
  const num = val.replace(/,/g, "").replace(/[^0-9]/g, "");
  if (!num) return "";
  return Number(num).toLocaleString("en-US");
}

function rawAmount(val) {
  return val.replace(/,/g, "").replace(/[^0-9]/g, "");
}

export default function AddExpense() {
  const navigate = useNavigate();
  const mutation = useCreateTransaction();
  const [form, setForm] = useState({
    amount: "",
    date: "",
    category: "ozuq-ovqat",
    note: "",
  });
  const [displayAmount, setDisplayAmount] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const raw = rawAmount(form.amount);
    if (!raw) return setError("Summani kiriting");
    mutation.mutate(
      {
        type: "chiqim",
        amount: Number(raw),
        date: form.date || new Date().toISOString().slice(0, 10),
        category: form.category,
        note: form.note,
      },
      {
        onSuccess: () => navigate("/"),
        onError: (err) => setError(err.message || "Xatolik yuz berdi"),
      }
    );
  };

  return (
    <div className="form-card">
      <h2 className="form-title">Chiqim qo'shish</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Summa (so'm)</label>
          <input
            type="text"
            inputMode="numeric"
            required
            placeholder="Masalan: 50,000"
            value={displayAmount}
            onChange={(e) => {
              const raw = rawAmount(e.target.value);
              setForm({ ...form, amount: raw });
              setDisplayAmount(formatAmount(raw));
              setError("");
            }}
          />
        </div>

        <div className="form-group">
          <label>Kategoriya</label>
          <div className="category-pills">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`category-pill${form.category === c.id ? " selected" : ""}`}
                onClick={() => setForm({ ...form, category: c.id })}
              >
                {c.icon} {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Sana</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Izoh</label>
          <input
            placeholder="Nima sotib olindi?"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
        </div>

        {error && (
          <div style={{
            padding: "10px 14px",
            background: "var(--danger-bg)",
            color: "var(--danger)",
            borderRadius: "var(--radius)",
            fontSize: "0.85rem",
            marginBottom: 16,
          }}>
            {error}
          </div>
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <>
                <div className="loading-spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                Saqlanmoqda...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Chiqimni saqlash
              </>
            )}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/")}
          >
            Bekor qilish
          </button>
        </div>
      </form>
    </div>
  );
}
