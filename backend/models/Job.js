const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        company: {
            type: String,
            required: true,
        },

        location: {
            type: String,
            required: true,
        },

        salary: {
            min: {
                type: Number,
                default: 0,
            },
            max: {
                type: Number,
                default: 0,
            },
        },

        type: {
            type: String,
            enum: ["full-time", "part-time", "contract", "internship"],
            default: "full-time",
        },

        requirements: {
            type: [String],
            default: [],
        },

        postedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        deadline: {
            type: Date,
        },

        status: {
            type: String,
            enum: ["open", "closed"],
            default: "open",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Job", jobSchema);
