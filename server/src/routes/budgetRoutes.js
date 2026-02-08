import express from "express";
import authMiddleware from "../middleware/auth.js";
import { getBudgetStatus, updateBudget } from "../controllers/budgetController.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", getBudgetStatus);
router.put("/", updateBudget);

export default router;
