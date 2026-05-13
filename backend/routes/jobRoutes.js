const express = require("express");

const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");

const {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob,
} = require("../controllers/jobController");

// Public routes
router.get("/", getAllJobs);

router.get("/:id", getJobById);

// Admin/HR only routes
router.post("/", protect, authorize("admin", "hr"), createJob);

router.put("/:id", protect, authorize("admin", "hr"), updateJob);

router.delete("/:id", protect, authorize("admin", "hr"), deleteJob);

module.exports = router;
