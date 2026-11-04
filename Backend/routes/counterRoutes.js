import express from "express";

import {
  getCounters,
  createCounter,
  updateCounter,
  updateCounterStatus,
} from "../controllers/counterController.js";

import isAuth from "../middleware/isauth.js";
import isAdmin from "../middleware/isAdmin.js";

const router = express.Router();

// Public route: Students can view counters
router.get("/", getCounters);

// Admin-only routes
router.post("/", isAuth, isAdmin, createCounter);

router.put("/:id", isAuth, isAdmin, updateCounter);

router.patch("/:id/status", isAuth, isAdmin, updateCounterStatus);

export default router;