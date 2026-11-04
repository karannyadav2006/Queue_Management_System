import express from "express";

import isauth from "../middleware/isauth.js";
import isStaff from "../middleware/isStaff.js";

import {
  getStaffQueue,
  callNext,
  completeToken,
  skipToken,
} from "../controllers/staffController.js";

const router = express.Router();

router.get("/queue", isauth, isStaff, getStaffQueue);

router.post("/call-next", isauth, isStaff, callNext);

router.post("/complete", isauth, isStaff, completeToken);

router.post("/skip", isauth, isStaff, skipToken);

export default router;