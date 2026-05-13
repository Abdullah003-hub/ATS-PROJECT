const Job = require("../models/Job");

// @desc    Create a new job
// @route   POST /api/jobs
// @access  Private (Admin/HR only)
const createJob = async (req, res) => {

    try {

        const { title, description, company, location, salary, type, requirements, deadline } = req.body;

        const job = await Job.create({
            title,
            description,
            company,
            location,
            salary,
            type,
            requirements,
            deadline,
            postedBy: req.user._id,
        });

        res.status(201).json({
            message: "Job created successfully",
            job,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
const getAllJobs = async (req, res) => {

    try {

        const jobs = await Job.find({ status: "open" })
            .populate("postedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Jobs fetched successfully",
            count: jobs.length,
            jobs,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res) => {

    try {

        const job = await Job.findById(req.params.id)
            .populate("postedBy", "name email");

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        res.status(200).json({
            message: "Job fetched successfully",
            job,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Private (Admin/HR only)
const updateJob = async (req, res) => {

    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: "Job updated successfully",
            job: updatedJob,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Private (Admin/HR only)
const deleteJob = async (req, res) => {

    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        await Job.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Job deleted successfully",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

module.exports = {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob,
};
