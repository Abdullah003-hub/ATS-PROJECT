const cloudinary = require("../config/cloudinary");
const User = require("../models/User");

// Helper — upload buffer to Cloudinary
const uploadToCloudinary = (fileBuffer, folder, resourceType = "auto") => {

    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: `ats/${folder}`,
                resource_type: resourceType,
            },
            (error, result) => {

                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }

            }
        );

        stream.end(fileBuffer);

    });

};

// @desc    Upload resume (PDF)
// @route   POST /api/upload/resume
// @access  Private
const uploadResume = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded. Please attach a resume (PDF/DOC/DOCX)",
            });
        }

        const result = await uploadToCloudinary(req.file.buffer, "resumes", "raw");

        // Update user's resume field
        await User.findByIdAndUpdate(req.user._id, {
            resume: result.secure_url,
        });

        res.status(200).json({
            message: "Resume uploaded successfully",
            url: result.secure_url,
            publicId: result.public_id,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Upload profile image
// @route   POST /api/upload/image
// @access  Private
const uploadImage = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded. Please attach an image (JPG/PNG/WEBP)",
            });
        }

        const result = await uploadToCloudinary(req.file.buffer, "images", "image");

        res.status(200).json({
            message: "Image uploaded successfully",
            url: result.secure_url,
            publicId: result.public_id,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

module.exports = {
    uploadResume,
    uploadImage,
};
