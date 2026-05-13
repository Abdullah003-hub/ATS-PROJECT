const User = require("../models/User");

// @desc    Get logged-in user's profile
// @route   GET /api/user/profile
// @access  Private
const getUserProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json({
            message: "Profile fetched successfully",
            user,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Update logged-in user's profile
// @route   PUT /api/user/profile
// @access  Private
const updateUserProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.resume = req.body.resume || user.resume;
        user.coverLetter = req.body.coverLetter || user.coverLetter;

        const updatedUser = await user.save();

        res.status(200).json({
            message: "Profile updated successfully",
            user: {
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                resume: updatedUser.resume,
                coverLetter: updatedUser.coverLetter,
            },
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// @desc    Get all users (Admin only)
// @route   GET /api/user/all
// @access  Private (Admin)
const getAllUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        res.status(200).json({
            message: "All users fetched successfully",
            count: users.length,
            users,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

module.exports = {
    getUserProfile,
    updateUserProfile,
    getAllUsers,
};
