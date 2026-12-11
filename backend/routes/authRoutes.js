import express from "express";

import {
    registerAdmin,
    loginAdmin,
    logoutAdmin,
    getCurrentAdmin
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin);

// Restore the logged-in admin session
router.get("/me", protect, getCurrentAdmin);

export default router;