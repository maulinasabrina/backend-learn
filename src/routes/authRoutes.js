import express from "express";
import { login, dashboard } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", login);
router.get("/dashboard", authMiddleware, dashboard);

export default router;
