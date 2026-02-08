import React, { useEffect, useState } from "react";
import api from "../services/api.js";
import { categories } from "../utils/constants.js";

const emptyForm = {
  amount: "",
  category: "Food",
  date: new Date().toISOString().split("T")[0],
  notes: ""
};

const AddExpense = () => {
  const [form, setForm] = useState(emptyForm);
  const [expenses, setExpenses] = useState([]);
  const [filters, setFilters] = useState({
    category: "",
    startDate: "",
    endDate: "",
    month: "",
    year: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadExpenses = async () => {
    try {
      const { data } = await api.get("/api/expenses", { params: filters });
      setExpenses(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load expenses");
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = { ...form, amount: Number(form.amount) };
      if (editingId) {
        await api.put(`/api/expenses/${editingId}`, payload);
      } else {
        await api.post("/api/expenses", payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add expense");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await api.delete(`/api/expenses/${id}`);
      await loadExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete expense");
    }
  };

  const handleEdit = (expense) => {
    setEditingId(expense._id);
    setForm({
      amount: expense.amount,
      category: expense.category,
      date: expense.date.split("T")[0],
      notes: expense.notes || ""
    });
  };

  const applyFilters = async (event) => {
    event.preventDefault();
    await loadExpenses();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr,1fr]">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-semibold">Log new expense</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Capture daily spending and stay in control.
        </p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">Amount</label>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={(event) => setForm({ ...form, amount: event.target.value })}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={(event) => setForm({ ...form, category: event.target.value })}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={(event) => setForm({ ...form, date: event.target.value })}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={(event) => setForm({ ...form, notes: event.target.value })}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900"
              rows="3"
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            {loading ? "Saving..." : editingId ? "Update expense" : "Add expense"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="ml-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-200"
            >
              Cancel edit
            </button>
          )}
        </form>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-semibold">Filter expenses</h3>
          <form className="mt-4 grid gap-3 sm:grid-cols-3" onSubmit={applyFilters}>
            <select
              value={filters.category}
              onChange={(event) => setFilters({ ...filters, category: event.target.value })}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={filters.startDate}
              onChange={(event) => setFilters({ ...filters, startDate: event.target.value })}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
            <input
              type="date"
              value={filters.endDate}
              onChange={(event) => setFilters({ ...filters, endDate: event.target.value })}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
            <input
              type="text"
              placeholder="Month (MM)"
              value={filters.month}
              onChange={(event) => setFilters({ ...filters, month: event.target.value })}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
            <input
              type="text"
              placeholder="Year (YYYY)"
              value={filters.year}
              onChange={(event) => setFilters({ ...filters, year: event.target.value })}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
            >
              Apply
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-semibold">Recent expenses</h3>
          <div className="mt-4 space-y-3">
            {expenses.map((expense) => (
              <div
                key={expense._id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 px-4 py-3 text-sm dark:border-slate-800"
              >
                <div>
                  <p className="font-semibold">${expense.amount.toFixed(2)}</p>
                  <p className="text-xs text-slate-500">
                    {expense.category} · {new Date(expense.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-xs text-slate-500">{expense.notes}</p>
                  <button
                    type="button"
                    onClick={() => handleEdit(expense)}
                    className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(expense._id)}
                    className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
            {!expenses.length && (
              <p className="text-sm text-slate-500">No expenses found for the selected filters.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddExpense;
