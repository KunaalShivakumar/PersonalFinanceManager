import User from "../models/User.js";
import Expense from "../models/Expense.js";

export const updateBudget = async (req, res) => {
  try {
    const { monthlyBudget } = req.body;
    if (monthlyBudget === undefined || monthlyBudget === null) {
      return res.status(400).json({ message: "Monthly budget is required" });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { monthlyBudget },
      { new: true }
    );

    return res.json({ monthlyBudget: user.monthlyBudget });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update budget" });
  }
};

export const getBudgetStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const now = new Date();
    const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 23, 59, 59, 999));

    const expenses = await Expense.find({
      userId: req.user.id,
      date: { $gte: start, $lte: end }
    });

    const spent = expenses.reduce((sum, item) => sum + item.amount, 0);
    const budget = user?.monthlyBudget || 0;
    const percentageUsed = budget ? Math.min((spent / budget) * 100, 999) : 0;

    return res.json({
      monthlyBudget: budget,
      spent,
      remaining: Math.max(budget - spent, 0),
      percentageUsed,
      isOverBudget: budget > 0 && spent > budget
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load budget status" });
  }
};
