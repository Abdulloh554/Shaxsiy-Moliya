import { useAllTransactions, useDeleteTransaction } from "../hooks/useTransactions.js";
import "../App.css";

export default function Transactions() {
  const { data, isFetching } = useAllTransactions();
  const deleteMutation = useDeleteTransaction();

  return (
    <div>
      <div className="page-header">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div>
            <h1 className="page-title">Tranzaksiyalar</h1>
            <p className="page-subtitle">Barcha kirim va chiqimlar</p>
          </div>
          {isFetching && (
            <div className="loading-spinner" style={{ width: 16, height: 16, borderWidth: 2, flexShrink: 0 }} />
          )}
        </div>
      </div>

      {!data ? (
        <div className="empty">
          <div className="loading-spinner" />
        </div>
      ) : !data.length ? (
        <div className="empty">
          <div className="empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </div>
          <p>Hech qanday tranzaksiya yo'q</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tur</th>
                <th>Summa</th>
                <th>Sana</th>
                <th>Kategoriya</th>
                <th>Izoh</th>
                <th style={{ width: 50 }}></th>
              </tr>
            </thead>
            <tbody>
              {data.map((t) => (
                <tr key={t.id}>
                  <td>
                    <span className={`badge ${t.type === "kirim" ? "badge-income" : "badge-expense"}`}>
                      {t.type === "kirim" ? "Kirim" : "Chiqim"}
                    </span>
                  </td>
                  <td>
                    <strong style={{
                      color: t.type === "kirim" ? "var(--success)" : "var(--danger)",
                      fontWeight: 600,
                    }}>
                      {t.type === "kirim" ? "+" : "-"}
                      {Number(t.amount).toLocaleString("uz-UZ")}
                    </strong>
                  </td>
                  <td style={{ color: "var(--text-muted)" }}>{t.date}</td>
                  <td>{t.category ? (
                    <span style={{ color: "var(--text-secondary)" }}>{t.category}</span>
                  ) : (
                    <span style={{ color: "var(--text-dim)" }}>&mdash;</span>
                  )}</td>
                  <td style={{ color: "var(--text-muted)" }}>{t.note || <span style={{ color: "var(--text-dim)" }}>&mdash;</span>}</td>
                  <td>
                    <button
                      className="btn-icon"
                      title="O'chirish"
                      onClick={() => {
                        if (confirm("Rostdan ham o'chirilsinmi?")) {
                          deleteMutation.mutate(t.id);
                        }
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
