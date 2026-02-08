import React from "react";
import ThemeToggle from "./ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const TopBar = () => {
  const { auth, setAuth } = useAuth();

  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold">Welcome back{auth?.user?.name ? `, ${auth.user.name}` : ""}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Track your spending and stay on budget.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <ThemeToggle />
        {auth && (
          <button
            type="button"
            onClick={() => setAuth(null)}
            className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
          >
            Logout
          </button>
        )}
      </div>
    </header>
  );
};

export default TopBar;
