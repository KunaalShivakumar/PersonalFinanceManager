import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/add-expense", label: "Add Expense" },
  { to: "/reports", label: "Reports" },
  { to: "/settings", label: "Settings" }
];

const Sidebar = () => {
  return (
    <aside className="flex h-full w-full flex-col gap-6 bg-white p-6 shadow-lg dark:bg-slate-900">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">SmartSpend</p>
        <h1 className="text-2xl font-semibold">Personal Finance</h1>
      </div>
      <nav className="flex flex-1 flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-500 text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="rounded-xl bg-brand-50 p-4 text-xs text-brand-700 dark:bg-slate-800 dark:text-brand-100">
        <p className="font-semibold">Quick tip</p>
        <p className="mt-2">Log daily expenses to unlock AI-powered insights.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
