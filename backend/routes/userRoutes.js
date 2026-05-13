const express = require("express");

const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");

const {
    getUserProfile,
    updateUserProfile,
    getAllUsers,
} = require("../controllers/userController");

// Protected routes — require valid JWT
router.get("/profile", protect, getUserProfile);

router.put("/profile", protect, updateUserProfile);

// Admin-only route
router.get("/all", protect, authorize("admin"), getAllUsers);

module.exports = router;
