import { useBalance } from "../hooks/useTransactions.js";
import "../App.css";

export default function Dashboard() {
  const { data, isFetching } = useBalance();

  return (
    <div>
      <div className="page-header">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div>
            <h1 className="page-title">Bosh sahifa</h1>
            <p className="page-subtitle">Shaxsiy moliya ko'rsatkichlari</p>
          </div>
          {isFetching && (
            <div className="loading-spinner" style={{ width: 16, height: 16, borderWidth: 2, flexShrink: 0 }} />
          )}
        </div>
      </div>

      {!data ? (
        <div className="empty">
          <div className="empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
              <path d="M12 18V6" />
            </svg>
          </div>
          <p>Ma'lumot yuklanmoqda...</p>
        </div>
      ) : (
        <>
          <div className="cards">
            <div className="card income-card">
              <div className="card-label">Jami kirim</div>
              <div className="card-value" style={{ color: "var(--success)" }}>
                {data.totalIncome.toLocaleString("uz-UZ")} so'm
              </div>
            </div>
            <div className="card expense-card">
              <div className="card-label">Jami chiqim</div>
              <div className="card-value" style={{ color: "var(--danger)" }}>
                {data.totalExpense.toLocaleString("uz-UZ")} so'm
              </div>
            </div>
            <div className="card balance-card">
              <div className="card-label">Qoldiq</div>
              <div className="card-value" style={{
                color: (data.balance ?? 0) >= 0 ? "var(--success)" : "var(--danger)",
              }}>
                {(data.balance ?? 0) >= 0 ? "+" : ""}
                {data.balance.toLocaleString("uz-UZ")} so'm
              </div>
            </div>
          </div>

          {data.totalIncome === 0 && data.totalExpense === 0 && (
            <div className="empty">
              <div className="empty-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                  <path d="M12 18V6" />
                </svg>
              </div>
              <p>Hozircha hech qanday ma'lumot yo'q</p>
              <p style={{ fontSize: "0.85rem", marginTop: 4 }}>Kirim yoki chiqim qo'shishni boshlang</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
