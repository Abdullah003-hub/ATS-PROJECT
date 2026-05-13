const express = require("express");

const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");

const {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus,
} = require("../controllers/applicationController");

// Candidate routes
router.post("/:jobId", protect, applyForJob);

router.get("/my", protect, getMyApplications);

// Admin/HR routes
router.get("/job/:jobId", protect, authorize("admin", "hr"), getJobApplications);

router.put("/:id/status", protect, authorize("admin", "hr"), updateApplicationStatus);

module.exports = router;
