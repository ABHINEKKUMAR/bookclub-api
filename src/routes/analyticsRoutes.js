import express from "express";
import {
  getAnalytics,
  createAnalytics,
  updateKpi,
  deleteKpi,
  addActivity,
  deleteActivity,
} from "../controllers/analyticsController.js";

const router = express.Router();

// Get all analytics
router.get("/", getAnalytics);

// Create default data
router.post("/init", createAnalytics);

// KPI operations
router.put("/kpi/:kpiId", updateKpi);
router.delete("/kpi/:kpiId", deleteKpi);

// Activity operations
router.post("/activity", addActivity);
router.delete("/activity/:index", deleteActivity);

export default router;