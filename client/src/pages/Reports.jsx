import React, { useState } from "react";
import api from "../services/api.js";

const Reports = () => {
  const [summary, setSummary] = useState(null);
  const [month, setMonth] = useState(String(new Date().getMonth() + 1).padStart(2, "0"));
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [error, setError] = useState("");

  const loadSummary = async () => {
    setError("");
    try {
      const { data } = await api.get("/api/reports/summary");
      setSummary(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load report summary");
    }
  };

  const exportCsv = async () => {
    setError("");
    try {
      const response = await api.get("/api/reports/export", {
        params: { month, year },
        responseType: "blob"
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `smartspend-${year}-${month}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to export CSV");
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-semibold">Reports & insights</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Export monthly data and review summary statistics.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={loadSummary}
            className="rounded-xl bg-brand-500 px-4 py-2 text-xs font-semibold text-white"
          >
            Load summary
          </button>
          <div className="flex items-center gap-2">
            <input
              value={month}
              onChange={(event) => setMonth(event.target.value)}
              className="w-16 rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
              placeholder="MM"
            />
            <input
              value={year}
              onChange={(event) => setYear(event.target.value)}
              className="w-20 rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
              placeholder="YYYY"
            />
            <button
              type="button"
              onClick={exportCsv}
              className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
            >
              Export CSV
            </button>
          </div>
        </div>
        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
      </div>

      {summary && (
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Highest category</p>
            <p className="mt-3 text-xl font-semibold">{summary.highestCategory || "--"}</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Average monthly spend</p>
            <p className="mt-3 text-xl font-semibold">${summary.averageMonthlySpend.toFixed(2)}</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Lowest month</p>
            <p className="mt-3 text-xl font-semibold">{summary.lowestSpendingMonth || "--"}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
