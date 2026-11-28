import express from "express";

import isAuth from "../middleware/isauth.js";
import isAdmin from "../middleware/isAdmin.js";

import {
  getDashboardStats,
   getAllStaff,
  createStaff,
  assignStaffCounter,
  getQueueMonitor
} from "../controllers/adminController.js";

const router = express.Router();

router.get(
  "/dashboard-stats",
  isAuth,
  isAdmin,
  getDashboardStats
   
);
// Staff Management
router.get("/staff", isAuth, isAdmin, getAllStaff);

router.post("/staff", isAuth, isAdmin, createStaff);

router.patch(
  "/staff/:id/assign-counter",
  isAuth,
  isAdmin,
  assignStaffCounter
);
router.get(
  "/queue-monitor",
  isAuth,
  isAdmin,
  getQueueMonitor
);

export default router;