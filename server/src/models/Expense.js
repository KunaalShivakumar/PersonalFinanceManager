import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      enum: [
        "Food",
        "Transport",
        "Rent",
        "Utilities",
        "Entertainment",
        "Health",
        "Shopping",
        "Others"
      ],
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    notes: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);
