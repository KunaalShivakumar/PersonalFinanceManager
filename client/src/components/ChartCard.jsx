import React from "react";

const ChartCard = ({ title, children, helper }) => {
  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <p className="text-sm font-semibold">{title}</p>
        {helper && <p className="text-xs text-slate-500 dark:text-slate-400">{helper}</p>}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
};

export default ChartCard;
