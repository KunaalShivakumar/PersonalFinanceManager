import React, { useEffect, useState } from "react";
import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";
import api from "../services/api.js";
import StatCard from "../components/StatCard.jsx";
import ChartCard from "../components/ChartCard.jsx";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [budget, setBudget] = useState(null);
  const [insights, setInsights] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [dashboardRes, budgetRes, insightsRes] = await Promise.all([
          api.get("/api/dashboard"),
          api.get("/api/budget"),
          api.get("/api/insights")
        ]);
        setDashboard(dashboardRes.data);
        setBudget(budgetRes.data);
        setInsights(insightsRes.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard data");
      }
    };

    load();
  }, []);

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  if (!dashboard || !budget || !insights) {
    return <p className="text-slate-500">Loading dashboard...</p>;
  }

  const categoryLabels = Object.keys(dashboard.categoryBreakdown || {});
  const categoryValues = Object.values(dashboard.categoryBreakdown || {});

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Monthly spending"
          value={`$${dashboard.totalMonthly.toFixed(2)}`}
          helper="Total spend this month"
        />
        <StatCard
          title="Yearly spending"
          value={`$${dashboard.totalYearly.toFixed(2)}`}
          helper="Total spend this year"
        />
        <StatCard
          title="Budget used"
          value={`${budget.percentageUsed.toFixed(1)}%`}
          helper={`$${budget.spent.toFixed(2)} of $${budget.monthlyBudget.toFixed(2)}`}
        />
        <StatCard
          title="Predicted next month"
          value={`$${insights.predictedNextMonth.toFixed(2)}`}
          helper={insights.trendWarning ? "Spending trend is rising" : "Stable spending trend"}
        />
      </div>

      {budget.isOverBudget && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-700 dark:bg-red-900/40 dark:text-red-100">
          You have exceeded your monthly budget. Consider adjusting your spending.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Monthly spending" helper="Track monthly expenses">
          <Bar
            data={{
              labels: dashboard.monthlySeries.labels,
              datasets: [
                {
                  label: "Monthly spend",
                  data: dashboard.monthlySeries.values,
                  backgroundColor: "#4c6fff"
                }
              ]
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } }
            }}
          />
        </ChartCard>
        <ChartCard title="Category breakdown" helper="This month's categories">
          <Pie
            data={{
              labels: categoryLabels,
              datasets: [
                {
                  data: categoryValues,
                  backgroundColor: [
                    "#4c6fff",
                    "#9333ea",
                    "#0ea5e9",
                    "#10b981",
                    "#f97316",
                    "#f43f5e",
                    "#eab308",
                    "#64748b"
                  ]
                }
              ]
            }}
            options={{
              responsive: true,
              plugins: { legend: { position: "bottom" } }
            }}
          />
        </ChartCard>
      </div>

      <ChartCard title="Yearly trend" helper="Last 12 months">
        <Line
          data={{
            labels: dashboard.yearlySeries.labels,
            datasets: [
              {
                label: "Yearly spend",
                data: dashboard.yearlySeries.values,
                borderColor: "#4c6fff",
                backgroundColor: "rgba(76, 111, 255, 0.2)",
                tension: 0.3
              }
            ]
          }}
          options={{
            responsive: true,
            plugins: { legend: { display: false } }
          }}
        />
      </ChartCard>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-sm font-semibold">AI-powered insights</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
          {insights.suggestions.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
