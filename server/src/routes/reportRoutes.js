import express from "express";
import authMiddleware from "../middleware/auth.js";
import { exportMonthlyCsv, getSummary } from "../controllers/reportController.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/summary", getSummary);
router.get("/export", exportMonthlyCsv);

export default router;
