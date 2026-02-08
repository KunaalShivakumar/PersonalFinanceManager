import Expense from "../models/Expense.js";

const buildFilters = (userId, query) => {
  const filters = { userId };
  if (query.category) {
    filters.category = query.category;
  }

  if (query.startDate || query.endDate) {
    filters.date = {};
    if (query.startDate) {
      filters.date.$gte = new Date(query.startDate);
    }
    if (query.endDate) {
      filters.date.$lte = new Date(query.endDate);
    }
  }

  if (query.month && query.year) {
    const monthIndex = Number(query.month) - 1;
    const yearValue = Number(query.year);
    const start = new Date(Date.UTC(yearValue, monthIndex, 1));
    const end = new Date(Date.UTC(yearValue, monthIndex + 1, 0, 23, 59, 59, 999));
    filters.date = { $gte: start, $lte: end };
  }

  return filters;
};

export const createExpense = async (req, res) => {
  try {
    const { amount, category, date, notes } = req.body;
    if (!amount || !category || !date) {
      return res.status(400).json({ message: "Amount, category, and date are required" });
    }

    const expense = await Expense.create({
      userId: req.user.id,
      amount,
      category,
      date,
      notes
    });

    return res.status(201).json(expense);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create expense" });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const filters = buildFilters(req.user.id, req.query);
    const expenses = await Expense.find(filters).sort({ date: -1 });
    return res.json(expenses);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch expenses" });
  }
};

export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const expense = await Expense.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    return res.json(expense);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update expense" });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const expense = await Expense.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    return res.json({ message: "Expense deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete expense" });
  }
};
