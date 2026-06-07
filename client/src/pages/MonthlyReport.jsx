import { useState } from "react";
import { useMonthlyReport, useCompareReport } from "../hooks/useTransactions.js";
import "../App.css";

const MONTHS = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
  "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr",
];

export default function MonthlyReport() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);

  const { data: report, isFetching: rLoading } = useMonthlyReport(year, month);
  const { data: compare, isFetching: cLoading } = useCompareReport(year, month);

  return (
    <div>
      <div className="page-header">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div>
            <h1 className="page-title">Oylik hisobot</h1>
            <p className="page-subtitle">Sarflar tahlili va solishtirish</p>
          </div>
          {(rLoading || cLoading) && (
            <div className="loading-spinner" style={{ width: 16, height: 16, borderWidth: 2, flexShrink: 0 }} />
          )}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select
            className="filter-select"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {MONTHS[i]}
              </option>
            ))}
          </select>
          <select
            className="filter-select"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {Array.from({ length: 5 }, (_, i) => {
              const y = now.getFullYear() - i;
              return (
                <option key={y} value={y}>
                  {y}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {!report ? (
        <div className="empty">
          <div className="loading-spinner" />
        </div>
      ) : (
        <>
          <div className="cards">
            <div className="card income-card">
              <div className="card-label">Kirim</div>
              <div className="card-value" style={{ color: "var(--success)" }}>
                {report.totalIncome.toLocaleString("uz-UZ")} so'm
              </div>
            </div>
            <div className="card expense-card">
              <div className="card-label">Chiqim</div>
              <div className="card-value" style={{ color: "var(--danger)" }}>
                {report.totalExpense.toLocaleString("uz-UZ")} so'm
              </div>
            </div>
            <div className="card balance-card">
              <div className="card-label">Qoldiq</div>
              <div className="card-value" style={{
                color: report.balance >= 0 ? "var(--success)" : "var(--danger)",
              }}>
                {report.balance >= 0 ? "+" : ""}
                {report.balance.toLocaleString("uz-UZ")} so'm
              </div>
            </div>
          </div>

          {report.categories?.length > 0 && (
            <div className="report-section">
              <h3>Kategoriyalar bo'yicha sarflar</h3>
              <div className="table-wrap" style={{ border: "none", background: "transparent" }}>
                <table>
                  <thead>
                        <tr>
                          <th>Kategoriya</th>
                          <th>Summa</th>
                        </tr>
                  </thead>
                  <tbody>
                    {report.categories.map((c) => (
                      <tr key={c.category}>
                        <td style={{ fontWeight: 500 }}>{c.category}</td>
                        <td>
                          <strong>{Number(c.total).toLocaleString("uz-UZ")} so'm</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {compare && compare.previousExpense > 0 && (
            <div className="report-section">
              <h3>
                O'tgan oy ({MONTHS[compare.prevMonth - 1]} {compare.prevYear}) bilan solishtirish
              </h3>
              <div className="cards">
                <div className="card" style={{ borderLeft: "3px solid var(--text-muted)" }}>
                  <div className="card-label">O'tgan oy chiqim</div>
                  <div className="card-value" style={{ fontSize: "1.3rem" }}>
                    {compare.previousExpense.toLocaleString("uz-UZ")} so'm
                  </div>
                </div>
                <div className="card" style={{ borderLeft: "3px solid var(--danger)" }}>
                  <div className="card-label">Bu oy chiqim</div>
                  <div className="card-value" style={{ fontSize: "1.3rem" }}>
                    {compare.currentExpense.toLocaleString("uz-UZ")} so'm
                  </div>
                </div>
                <div className="card" style={{
                  borderLeft: `3px solid ${compare.diff > 0 ? "var(--danger)" : "var(--success)"}`,
                }}>
                  <div className="card-label">Farq</div>
                  <div className="card-value" style={{
                    fontSize: "1.3rem",
                    color: compare.diff > 0 ? "var(--danger)" : "var(--success)",
                  }}>
                    {compare.diff > 0 ? "+" : ""}
                    {compare.diff.toLocaleString("uz-UZ")} so'm
                  </div>
                </div>
                <div className="card" style={{
                  borderLeft: `3px solid ${compare.diffPercent > 0 ? "var(--danger)" : "var(--success)"}`,
                }}>
                  <div className="card-label">Farq %</div>
                  <div className="card-value" style={{
                    fontSize: "1.3rem",
                    color: compare.diffPercent > 0 ? "var(--danger)" : "var(--success)",
                  }}>
                    {compare.diffPercent > 0 ? "+" : ""}
                    {compare.diffPercent.toFixed(1)}%
                  </div>
                </div>
              </div>

              {compare.currentCategories?.length > 0 && (
                <div className="table-wrap" style={{ border: "none", background: "transparent" }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Kategoriya</th>
                        <th>O'tgan oy</th>
                        <th>Bu oy</th>
                        <th>Farq</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(() => {
                        const prevMap = Object.fromEntries(
                          compare.previousCategories.map((c) => [c.category, Number(c.total)])
                        );
                        const currMap = Object.fromEntries(
                          compare.currentCategories.map((c) => [c.category, Number(c.total)])
                        );
                        const allCats = [
                          ...new Set([
                            ...compare.previousCategories.map((c) => c.category),
                            ...compare.currentCategories.map((c) => c.category),
                          ]),
                        ].sort();
                        return allCats.map((cat) => {
                          const prev = prevMap[cat] || 0;
                          const curr = currMap[cat] || 0;
                          const diff = curr - prev;
                          return (
                            <tr key={cat}>
                              <td style={{ fontWeight: 500 }}>{cat}</td>
                              <td>{prev > 0 ? `${prev.toLocaleString("uz-UZ")} so'm` : <span style={{ color: "var(--text-dim)" }}>&mdash;</span>}</td>
                              <td>{curr > 0 ? `${curr.toLocaleString("uz-UZ")} so'm` : <span style={{ color: "var(--text-dim)" }}>&mdash;</span>}</td>
                              <td style={{
                                color: diff > 0 ? "var(--danger)" : diff < 0 ? "var(--success)" : "var(--text-muted)",
                                fontWeight: diff !== 0 ? 600 : 400,
                              }}>
                                {diff > 0 ? "+" : ""}
                                {diff !== 0 ? `${diff.toLocaleString("uz-UZ")} so'm` : <span style={{ color: "var(--text-dim)" }}>0</span>}
                              </td>
                            </tr>
                          );
                        });
                      })()}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {!report.categories?.length && (!compare || !compare.previousExpense) && (
            <div className="empty">
              <div className="empty-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </div>
              <p>Ma'lumot yetarli emas</p>
              <p style={{ fontSize: "0.85rem", marginTop: 4 }}>Hisobot uchun kamida 2 oylik ma'lumot kerak</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
