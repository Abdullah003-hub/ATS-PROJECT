const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "ats-resumes",
        allowed_formats: ["pdf", "doc", "docx"],
    },
});

const upload = multer({
    storage: storage,
});

module.exports = upload;