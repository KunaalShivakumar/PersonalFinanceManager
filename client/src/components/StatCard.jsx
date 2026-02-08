import React from "react";

const StatCard = ({ title, value, helper }) => {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
        {title}
      </p>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
      {helper && <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{helper}</p>}
    </div>
  );
};

export default StatCard;
