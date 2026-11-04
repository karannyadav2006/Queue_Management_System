import express from "express";

import { generateToken,getMyQueue } from "../controllers/tokenControllers.js";

import isAuth from "../middleware/isauth.js";

const router = express.Router();

router.post("/:counterId", isAuth, generateToken);
router.get("/my-queue", isAuth, getMyQueue);

export default router;