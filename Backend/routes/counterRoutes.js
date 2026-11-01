import express from "express";

import {
  getCounters,
  createCounter,
} from "../controllers/counterController.js";

const router = express.Router();

router.get("/", getCounters);
router.post("/", createCounter);

export default router;