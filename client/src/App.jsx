import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AddIncome from "./pages/AddIncome.jsx";
import AddExpense from "./pages/AddExpense.jsx";
import Transactions from "./pages/Transactions.jsx";
import MonthlyReport from "./pages/MonthlyReport.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/kirim" element={<AddIncome />} />
        <Route path="/chiqim" element={<AddExpense />} />
        <Route path="/tranzaksiyalar" element={<Transactions />} />
        <Route path="/hisobot" element={<MonthlyReport />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
