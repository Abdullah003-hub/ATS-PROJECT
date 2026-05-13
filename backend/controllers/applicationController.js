const Application = require("../models/Application");
const Job = require("../models/Job");

// @desc    Apply for a job
// @route   POST /api/applications/:jobId
// @access  Private (Candidates only)
const applyForJob = async (req, res) => {

    try {

        const { jobId } = req.params;
        const { resume, coverLetter } = req.body;

        // Check if job exists and is open
        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        if (job.status === "closed") {
            return res.status(400).json({
                message: "This job is no longer accepting applications",
            });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({
            job: jobId,
            candidate: req.user._id,
        });

        if (existingApplication) {
            return res.status(400).json({
                message: "You have already applied for this job",
            });
        }

        const application = await Application.create({
            job: jobId,
            candidate: req.user._id,
            resume: resume || req.user.resume || "",
            coverLetter: coverLetter || req.user.coverLetter || "",
        });

        res.status(201).json({
            message: "Application submitted successfully",
            application,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Get my applications (for logged-in candidate)
// @route   GET /api/applications/my
// @access  Private
const getMyApplications = async (req, res) => {

    try {

        const applications = await Application.find({ candidate: req.user._id })
            .populate("job", "title company location status")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Your applications fetched successfully",
            count: applications.length,
            applications,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Get all applications for a job (Admin/HR)
// @route   GET /api/applications/job/:jobId
// @access  Private (Admin/HR only)
const getJobApplications = async (req, res) => {

    try {

        const applications = await Application.find({ job: req.params.jobId })
            .populate("candidate", "name email resume coverLetter")
            .populate("job", "title company")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Applications fetched successfully",
            count: applications.length,
            applications,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Update application status (Admin/HR)
// @route   PUT /api/applications/:id/status
// @access  Private (Admin/HR only)
const updateApplicationStatus = async (req, res) => {

    try {

        const { status } = req.body;

        const validStatuses = ["pending", "reviewed", "shortlisted", "rejected", "accepted"];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
            });
        }

        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                message: "Application not found",
            });
        }

        application.status = status;
        await application.save();

        res.status(200).json({
            message: `Application status updated to '${status}'`,
            application,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

module.exports = {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus,
};
