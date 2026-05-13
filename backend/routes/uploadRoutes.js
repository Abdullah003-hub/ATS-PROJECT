const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const { protect } = require("../middleware/authMiddleware");

router.post(
    "/resume",
    protect,
    upload.single("resume"),
    async (req, res) => {

        res.status(200).json({
            message: "Resume Uploaded Successfully",
            file: req.file.path,
        });

    }
);

module.exports = router;