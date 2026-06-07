const BASE = "/api";

export async function getTransactions(year, month) {
  const params = new URLSearchParams();
  if (year) params.set("year", year);
  if (month) params.set("month", month);
  const res = await fetch(`${BASE}/transactions?${params}`);
  if (!res.ok) throw new Error("Xatolik yuz berdi");
  return res.json();
}

export async function createTransaction(data) {
  const res = await fetch(`${BASE}/transactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Xatolik yuz berdi");
  return res.json();
}

export async function deleteTransaction(id) {
  const res = await fetch(`${BASE}/transactions/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Xatolik yuz berdi");
  return res.json();
}

export async function getBalance() {
  const res = await fetch(`${BASE}/balance`);
  if (!res.ok) throw new Error("Xatolik yuz berdi");
  return res.json();
}

export async function getMonthlyReport(year, month) {
  const params = new URLSearchParams({ year, month });
  const res = await fetch(`${BASE}/report/monthly?${params}`);
  if (!res.ok) throw new Error("Xatolik yuz berdi");
  return res.json();
}

export async function getCompareReport(year, month) {
  const params = new URLSearchParams({ year, month });
  const res = await fetch(`${BASE}/report/compare?${params}`);
  if (!res.ok) throw new Error("Xatolik yuz berdi");
  return res.json();
}
