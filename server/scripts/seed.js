import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/User.js";
import Expense from "../src/models/Expense.js";

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await User.deleteMany({});
    await Expense.deleteMany({});

    const hashedPassword = await bcrypt.hash("password123", 10);
    const user = await User.create({
      name: "Demo User",
      email: "demo@smartspend.app",
      password: hashedPassword,
      monthlyBudget: 2000
    });

    const sampleExpenses = [
      {
        userId: user._id,
        amount: 45.5,
        category: "Food",
        date: new Date(),
        notes: "Groceries"
      },
      {
        userId: user._id,
        amount: 120,
        category: "Transport",
        date: new Date(),
        notes: "Monthly metro pass"
      },
      {
        userId: user._id,
        amount: 900,
        category: "Rent",
        date: new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth() - 1, 5)),
        notes: "Apartment rent"
      },
      {
        userId: user._id,
        amount: 65,
        category: "Entertainment",
        date: new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth() - 2, 12)),
        notes: "Streaming services"
      },
      {
        userId: user._id,
        amount: 220,
        category: "Utilities",
        date: new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth() - 2, 18)),
        notes: "Electricity bill"
      }
    ];

    await Expense.insertMany(sampleExpenses);

    console.log("Seed data created. Demo user: demo@smartspend.app / password123");
    process.exit(0);
  } catch (error) {
    console.error("Failed to seed data", error);
    process.exit(1);
  }
};

seed();
