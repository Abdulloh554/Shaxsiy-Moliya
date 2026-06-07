import express from "express";
import cors from "cors";
import { initDb, all, get, run } from "./db.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/transactions", (req, res) => {
  const { year, month } = req.query;
  let sql = "SELECT * FROM transactions";
  const params = [];
  const conditions = [];

  if (year && month) {
    conditions.push(
      "strftime('%Y', date) = ? AND strftime('%m', date) = ?"
    );
    params.push(String(year), String(month).padStart(2, "0"));
  }

  if (conditions.length) {
    sql += " WHERE " + conditions.join(" AND ");
  }

  sql += " ORDER BY date DESC, id DESC";
  res.json(all(sql, params));
});

app.post("/api/transactions", (req, res) => {
  const { type, amount, date, category, note } = req.body;

  if (!type || amount == null) {
    return res.status(400).json({ error: "type va amount majburiy" });
  }

  const result = run(
    "INSERT INTO transactions (type, amount, date, category, note) VALUES (?, ?, ?, ?, ?)",
    [
      type,
      Number(amount),
      date || new Date().toISOString().slice(0, 10),
      category || null,
      note || "",
    ]
  );

  const row = get("SELECT * FROM transactions WHERE id = ?", [
    result.lastInsertRowid,
  ]);
  res.status(201).json(row);
});

app.delete("/api/transactions/:id", (req, res) => {
  const result = run("DELETE FROM transactions WHERE id = ?", [
    Number(req.params.id),
  ]);

  if (result.changes === 0) {
    return res.status(404).json({ error: "Tranzaksiya topilmadi" });
  }

  res.json({ message: "Ochirildi" });
});

app.get("/api/balance", (req, res) => {
  const kirim = get(
    "SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'kirim'"
  );
  const chiqim = get(
    "SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'chiqim'"
  );

  res.json({
    totalIncome: kirim.total,
    totalExpense: chiqim.total,
    balance: kirim.total - chiqim.total,
  });
});

app.get("/api/report/monthly", (req, res) => {
  const year = req.query.year || new Date().getFullYear();
  const month = String(
    req.query.month || new Date().getMonth() + 1
  ).padStart(2, "0");

  const kirim = get(
    "SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'kirim' AND strftime('%Y', date) = ? AND strftime('%m', date) = ?",
    [String(year), month]
  );

  const chiqim = get(
    "SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'chiqim' AND strftime('%Y', date) = ? AND strftime('%m', date) = ?",
    [String(year), month]
  );

  const categories = all(
    "SELECT category, SUM(amount) as total FROM transactions WHERE type = 'chiqim' AND strftime('%Y', date) = ? AND strftime('%m', date) = ? GROUP BY category ORDER BY total DESC",
    [String(year), month]
  );

  res.json({
    year: Number(year),
    month: Number(month),
    totalIncome: kirim.total,
    totalExpense: chiqim.total,
    balance: kirim.total - chiqim.total,
    categories,
  });
});

app.get("/api/report/compare", (req, res) => {
  const year = Number(req.query.year || new Date().getFullYear());
  const month = Number(req.query.month || new Date().getMonth() + 1);

  const prevMonth = month === 1 ? 12 : month - 1;
  const prevYear = month === 1 ? year - 1 : year;

  const current = get(
    "SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'chiqim' AND strftime('%Y', date) = ? AND strftime('%m', date) = ?",
    [String(year), String(month).padStart(2, "0")]
  );

  const previous = get(
    "SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'chiqim' AND strftime('%Y', date) = ? AND strftime('%m', date) = ?",
    [String(prevYear), String(prevMonth).padStart(2, "0")]
  );

  const currentCats = all(
    "SELECT category, SUM(amount) as total FROM transactions WHERE type = 'chiqim' AND strftime('%Y', date) = ? AND strftime('%m', date) = ? GROUP BY category",
    [String(year), String(month).padStart(2, "0")]
  );

  const prevCats = all(
    "SELECT category, SUM(amount) as total FROM transactions WHERE type = 'chiqim' AND strftime('%Y', date) = ? AND strftime('%m', date) = ? GROUP BY category",
    [String(prevYear), String(prevMonth).padStart(2, "0")]
  );

  const diff = current.total - previous.total;

  res.json({
    currentYear: year,
    currentMonth: month,
    prevYear,
    prevMonth,
    currentExpense: current.total,
    previousExpense: previous.total,
    diff,
    diffPercent: previous.total > 0 ? (diff / previous.total) * 100 : 0,
    currentCategories: currentCats,
    previousCategories: prevCats,
  });
});

await initDb();
app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
});
