const crypto = require("crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");

const router = express.Router();
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar, bio: user.bio, favoriteGenres: user.favoriteGenres });
const createToken = (user) => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password || password.length < 8) {
      return res.status(400).json({ success: false, message: "Name, valid email, and password of at least 8 characters are required" });
    }
    if (await User.exists({ email: email.toLowerCase() })) {
      return res.status(409).json({ success: false, message: "An account with this email already exists" });
    }
    const user = await User.create({ name: name.trim(), email: email.toLowerCase(), password: await bcrypt.hash(password, 12), role: "reader" });
    res.status(201).json({ success: true, token: createToken(user), user: publicUser(user) });
  } catch (error) { next(error); }
});

router.post("/login", async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email?.toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(req.body.password || "", user.password))) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    if (user.status !== "Active") return res.status(403).json({ success: false, message: "Account is suspended" });
    res.json({ success: true, token: createToken(user), user: publicUser(user) });
  } catch (error) { next(error); }
});

router.get("/me", auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({ success: true, user: publicUser(user) });
  } catch (error) { next(error); }
});

router.put("/me", auth, async (req, res, next) => {
  try {
    const updates = { name: req.body.name, avatar: req.body.avatar, bio: req.body.bio, favoriteGenres: req.body.favoriteGenres };
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true });
    res.json({ success: true, user: publicUser(user) });
  } catch (error) { next(error); }
});

router.post("/forgot-password", async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email?.toLowerCase() });
    if (user) {
      const rawToken = crypto.randomBytes(32).toString("hex");
      user.resetPasswordToken = crypto.createHash("sha256").update(rawToken).digest("hex");
      user.resetPasswordExpires = Date.now() + 30 * 60 * 1000;
      await user.save();
      if (process.env.NODE_ENV !== "production") {
        return res.json({ success: true, message: "Reset token created for development", resetToken: rawToken });
      }
    }
    res.json({ success: true, message: "If the account exists, reset instructions will be sent" });
  } catch (error) { next(error); }
});

router.post("/reset-password/:token", async (req, res, next) => {
  try {
    const token = crypto.createHash("sha256").update(req.params.token).digest("hex");
    const user = await User.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: Date.now() } }).select("+resetPasswordToken +resetPasswordExpires");
    if (!user || !req.body.password || req.body.password.length < 8) return res.status(400).json({ success: false, message: "Invalid reset token or password" });
    user.password = await bcrypt.hash(req.body.password, 12);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    res.json({ success: true, message: "Password updated" });
  } catch (error) { next(error); }
});

module.exports = router;
