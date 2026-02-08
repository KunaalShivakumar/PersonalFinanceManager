import { Parser } from "json2csv";
import Expense from "../models/Expense.js";

const groupByMonth = (expenses) => {
  const totals = {};
  expenses.forEach((expense) => {
    const date = new Date(expense.date);
    const key = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
    totals[key] = (totals[key] || 0) + expense.amount;
  });
  return totals;
};

export const getSummary = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user.id });
    if (!expenses.length) {
      return res.json({
        highestCategory: null,
        averageMonthlySpend: 0,
        lowestSpendingMonth: null
      });
    }

    const categoryTotals = expenses.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {});

    const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]?.[0];

    const monthTotals = groupByMonth(expenses);
    const monthValues = Object.values(monthTotals);
    const averageMonthlySpend =
      monthValues.reduce((sum, value) => sum + value, 0) / monthValues.length;

    const lowestMonthEntry = Object.entries(monthTotals).sort((a, b) => a[1] - b[1])[0];
    const lowestSpendingMonth = lowestMonthEntry ? lowestMonthEntry[0] : null;

    return res.json({ highestCategory, averageMonthlySpend, lowestSpendingMonth });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load report summary" });
  }
};

export const exportMonthlyCsv = async (req, res) => {
  try {
    const { month, year } = req.query;
    if (!month || !year) {
      return res.status(400).json({ message: "Month and year are required" });
    }

    const monthIndex = Number(month) - 1;
    const yearValue = Number(year);
    const start = new Date(Date.UTC(yearValue, monthIndex, 1));
    const end = new Date(Date.UTC(yearValue, monthIndex + 1, 0, 23, 59, 59, 999));

    const expenses = await Expense.find({
      userId: req.user.id,
      date: { $gte: start, $lte: end }
    }).sort({ date: -1 });

    const parser = new Parser({
      fields: ["date", "category", "amount", "notes"]
    });
    const csv = parser.parse(
      expenses.map((expense) => ({
        date: expense.date.toISOString().split("T")[0],
        category: expense.category,
        amount: expense.amount,
        notes: expense.notes || ""
      }))
    );

    res.header("Content-Type", "text/csv");
    res.attachment(`smartspend-${year}-${month}.csv`);
    return res.send(csv);
  } catch (error) {
    return res.status(500).json({ message: "Failed to export CSV" });
  }
};
