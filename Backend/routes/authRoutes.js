import express from 'express';
import {
  signup,
  login,
  logout,
  getCurrentUser,
} from "../controllers/auth.js";
import isAuth from '../middleware/isauth.js';

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/current", isAuth, getCurrentUser);

export default router;