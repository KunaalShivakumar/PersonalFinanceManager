import React, { useEffect, useState } from "react";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const Settings = () => {
  const { auth, setAuth } = useAuth();
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState("");

  const loadBudget = async () => {
    try {
      const { data } = await api.get("/api/budget");
      setBudget(data.monthlyBudget);
      setStatus(data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to load budget");
    }
  };

  useEffect(() => {
    loadBudget();
  }, []);

  const updateBudget = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      const { data } = await api.put("/api/budget", { monthlyBudget: Number(budget) });
      setMessage("Budget updated successfully.");
      setStatus((prev) => (prev ? { ...prev, monthlyBudget: data.monthlyBudget } : prev));
      setAuth({
        ...auth,
        user: { ...auth.user, monthlyBudget: data.monthlyBudget }
      });
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to update budget");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-semibold">Budget settings</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Set a monthly spending cap to stay on track.
        </p>
        <form className="mt-6 space-y-4" onSubmit={updateBudget}>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">Monthly budget</label>
            <input
              type="number"
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white"
          >
            Save budget
          </button>
        </form>
        {message && <p className="mt-3 text-sm text-slate-500">{message}</p>}
      </div>

      {status && (
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-semibold">Budget overview</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <p>Budget: ${status.monthlyBudget.toFixed(2)}</p>
            <p>Spent: ${status.spent.toFixed(2)}</p>
            <p>Remaining: ${status.remaining.toFixed(2)}</p>
            <p>Used: {status.percentageUsed.toFixed(1)}%</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
