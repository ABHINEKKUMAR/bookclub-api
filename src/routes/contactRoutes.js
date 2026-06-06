const express = require("express");
const { sendEmail } = require("../services/emailService");
const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name?.trim() || !email?.includes("@") || !message?.trim()) return res.status(400).json({ success: false, message: "Name, email, and message are required" });
    await sendEmail({ to: process.env.SUPPORT_EMAIL || process.env.EMAIL_FROM || email, subject: `BookClub support request from ${name}`, text: `${email}\n\n${message}` });
    res.status(201).json({ success: true, message: "Message received" });
  } catch (error) { next(error); }
});
module.exports = router;
