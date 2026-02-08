import Expense from "../models/Expense.js";
import { formatTrendInsights, linearRegressionPredict } from "../utils/insights.js";

const buildMonthlyTotals = (expenses) => {
  const totals = {};
  expenses.forEach((expense) => {
    const date = new Date(expense.date);
    const key = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
    totals[key] = (totals[key] || 0) + expense.amount;
  });

  const sortedKeys = Object.keys(totals).sort();
  return {
    labels: sortedKeys,
    values: sortedKeys.map((key) => totals[key])
  };
};

const buildCategoryTotalsForMonth = (expenses, year, monthIndex) => {
  return expenses.reduce((acc, item) => {
    const date = new Date(item.date);
    if (date.getUTCFullYear() === year && date.getUTCMonth() === monthIndex) {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
    }
    return acc;
  }, {});
};

export const getInsights = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user.id });
    if (!expenses.length) {
      return res.json({
        predictedNextMonth: 0,
        trendWarning: false,
        suggestions: ["Start adding expenses to receive smart insights."],
        history: { labels: [], values: [] }
      });
    }

    const history = buildMonthlyTotals(expenses);
    const predictedNextMonth = Math.max(0, Math.round(linearRegressionPredict(history.values)));

    const trendWarning = history.values.length > 1
      ? history.values[history.values.length - 1] > history.values[history.values.length - 2]
      : false;

    const now = new Date();
    const currentMonthTotals = buildCategoryTotalsForMonth(
      expenses,
      now.getUTCFullYear(),
      now.getUTCMonth()
    );
    const previousMonthDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
    const previousMonthTotals = buildCategoryTotalsForMonth(
      expenses,
      previousMonthDate.getUTCFullYear(),
      previousMonthDate.getUTCMonth()
    );

    const suggestions = formatTrendInsights({ currentMonthTotals, previousMonthTotals });

    return res.json({ predictedNextMonth, trendWarning, suggestions, history });
  } catch (error) {
    return res.status(500).json({ message: "Failed to generate insights" });
  }
};
