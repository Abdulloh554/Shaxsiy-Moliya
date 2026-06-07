import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTransactions,
  createTransaction,
  deleteTransaction,
  getBalance,
  getMonthlyReport,
  getCompareReport,
} from "../api/transactionsApi.js";

const stale = { staleTime: 60000, gcTime: 300000 };
const staleShort = { staleTime: 30000, gcTime: 120000 };

export function useTransactions(year, month) {
  return useQuery({
    queryKey: ["transactions", year, month],
    queryFn: () => getTransactions(year, month),
    ...staleShort,
  });
}

export function useAllTransactions() {
  return useQuery({
    queryKey: ["transactions"],
    queryFn: () => getTransactions(),
    ...stale,
  });
}

export function useCreateTransaction() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createTransaction,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["balance"] });
      qc.invalidateQueries({ queryKey: ["report"] });
    },
  });
}

export function useDeleteTransaction() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteTransaction,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["balance"] });
      qc.invalidateQueries({ queryKey: ["report"] });
    },
  });
}

export function useBalance() {
  return useQuery({
    queryKey: ["balance"],
    queryFn: getBalance,
    ...staleShort,
  });
}

export function useMonthlyReport(year, month) {
  return useQuery({
    queryKey: ["report", "monthly", year, month],
    queryFn: () => getMonthlyReport(year, month),
    ...stale,
  });
}

export function useCompareReport(year, month) {
  return useQuery({
    queryKey: ["report", "compare", year, month],
    queryFn: () => getCompareReport(year, month),
    ...stale,
  });
}
