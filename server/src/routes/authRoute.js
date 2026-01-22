import express from "express";
import { login, getProfile, signup } from "../controllers/auth.controllers.js";
import authMiddleware from "../middleware/middleware.js";

const router = express.Router();

// Route for user login
router.post("/login", login);
router.post("/signup", signup);
router.post("/me", authMiddleware, getProfile);

export default router;
