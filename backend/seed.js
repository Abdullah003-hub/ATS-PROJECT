const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Job = require("./models/Job");
const User = require("./models/User");

dotenv.config();

const seedJobs = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected for seeding...");

        // Find an admin or first user to be the poster
        let user = await User.findOne({ role: "admin" });
        if (!user) {
            user = await User.findOne();
        }

        if (!user) {
            console.log("No user found. Please register a user first.");
            process.exit(1);
        }

        const sampleJobs = [
            {
                title: "Senior Full Stack Developer",
                company: "Tech Corp",
                location: "San Francisco, CA",
                salary: { min: 150000, max: 200000 },
                description: "Looking for an experienced full stack developer with React and Node.js expertise.",
                type: "full-time",
                requirements: ["React", "Node.js", "PostgreSQL"],
                postedBy: user._id,
            },
            {
                title: "Product Manager",
                company: "Innovation Labs",
                location: "New York, NY",
                salary: { min: 130000, max: 170000 },
                description: "Lead product strategy and roadmap for our flagship platform.",
                type: "full-time",
                requirements: ["Product Management", "Strategy", "Agile"],
                postedBy: user._id,
            },
            {
                title: "UX/UI Designer",
                company: "Design Studio",
                location: "Remote",
                salary: { min: 100000, max: 140000 },
                description: "Create beautiful and intuitive user experiences for web and mobile apps.",
                type: "contract",
                requirements: ["Figma", "UI/UX Design", "Prototyping"],
                postedBy: user._id,
            },
            {
                title: "DevOps Engineer",
                company: "Cloud Systems",
                location: "Seattle, WA",
                salary: { min: 140000, max: 180000 },
                description: "Manage cloud infrastructure and deployment pipelines.",
                type: "full-time",
                requirements: ["AWS", "Kubernetes", "Docker"],
                postedBy: user._id,
            },
        ];

        await Job.deleteMany(); // Clear existing jobs
        await Job.insertMany(sampleJobs);

        console.log("Sample jobs seeded successfully!");
        process.exit();
    } catch (error) {
        console.error("Error seeding jobs:", error);
        process.exit(1);
    }
};

seedJobs();
