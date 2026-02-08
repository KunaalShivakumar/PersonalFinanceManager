import Expense from "../models/Expense.js";

const toMonthKey = (date) =>
  `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;

export const getDashboard = async (req, res) => {
  try {
    const now = new Date();
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const monthEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 23, 59, 59, 999));
    const yearStart = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
    const yearEnd = new Date(Date.UTC(now.getUTCFullYear(), 11, 31, 23, 59, 59, 999));

    const [monthExpenses, yearExpenses] = await Promise.all([
      Expense.find({ userId: req.user.id, date: { $gte: monthStart, $lte: monthEnd } }),
      Expense.find({ userId: req.user.id, date: { $gte: yearStart, $lte: yearEnd } })
    ]);

    const totalMonthly = monthExpenses.reduce((sum, item) => sum + item.amount, 0);
    const totalYearly = yearExpenses.reduce((sum, item) => sum + item.amount, 0);

    const categoryBreakdown = monthExpenses.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {});

    const allExpenses = await Expense.find({ userId: req.user.id }).sort({ date: 1 });
    const monthlyTotals = allExpenses.reduce((acc, item) => {
      const key = toMonthKey(new Date(item.date));
      acc[key] = (acc[key] || 0) + item.amount;
      return acc;
    }, {});

    const labels = Object.keys(monthlyTotals).sort();
    const values = labels.map((label) => monthlyTotals[label]);

    return res.json({
      totalMonthly,
      totalYearly,
      categoryBreakdown,
      monthlySeries: { labels, values },
      yearlySeries: { labels, values }
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load dashboard" });
  }
};
