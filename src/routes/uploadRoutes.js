const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith("image/")) });
cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });

router.post("/image", auth, allowRoles("admin", "editor", "librarian", "club-host"), upload.single("image"), async (req, res, next) => {
  try {
    if (!req.file || !process.env.CLOUDINARY_CLOUD_NAME) return res.status(400).json({ success: false, message: "Image and Cloudinary configuration are required" });
    const result = await new Promise((resolve, reject) => cloudinary.uploader.upload_stream({ folder: "bookclub" }, (error, value) => error ? reject(error) : resolve(value)).end(req.file.buffer));
    res.status(201).json({ success: true, url: result.secure_url, publicId: result.public_id });
  } catch (error) { next(error); }
});
module.exports = router;
