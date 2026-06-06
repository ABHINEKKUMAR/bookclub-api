const express = require("express");
const Loan = require("../models/Loan");
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");
const { sendEmail } = require("../services/emailService");

const router = express.Router();
router.use(auth);

router.get("/mine", async (req, res, next) => {
  try {
    await Loan.updateMany({ status: "Borrowed", dueAt: { $lt: new Date() } }, { status: "Overdue" });
    const loans = await Loan.find({ user: req.user.id }).populate("book", "title author coverImage").populate("library", "name location").sort({ createdAt: -1 });
    res.json({ success: true, loans });
  } catch (error) { next(error); }
});

router.get("/", allowRoles("admin", "librarian"), async (req, res, next) => {
  try {
    await Loan.updateMany({ status: "Borrowed", dueAt: { $lt: new Date() } }, { status: "Overdue" });
    const loans = await Loan.find().populate("user", "name email").populate("book", "title author").populate("library", "name").sort({ createdAt: -1 });
    res.json({ success: true, loans });
  } catch (error) { next(error); }
});

router.post("/reserve", async (req, res, next) => {
  try {
    const existing = await Loan.findOne({ user: req.user.id, book: req.body.book, status: { $in: ["Reserved", "Borrowed", "Overdue"] } });
    if (existing) return res.status(409).json({ success: false, message: "You already have an active request for this book" });
    const loan = await Loan.create({ user: req.user.id, book: req.body.book, library: req.body.library || null, status: "Reserved" });
    res.status(201).json({ success: true, loan });
  } catch (error) { next(error); }
});

router.put("/:id/status", allowRoles("admin", "librarian"), async (req, res, next) => {
  try {
    const loan = await Loan.findById(req.params.id);
    if (!loan) return res.status(404).json({ success: false, message: "Loan not found" });
    const book = await Book.findById(loan.book);
    if (req.body.status === "Borrowed" && loan.status !== "Borrowed") {
      if (!book || book.availableCopies < 1) return res.status(409).json({ success: false, message: "No copies available" });
      book.availableCopies -= 1; await book.save();
      loan.borrowedAt = new Date(); loan.dueAt = new Date(Date.now() + 14 * 86400000);
    }
    if (req.body.status === "Returned" && ["Borrowed", "Overdue"].includes(loan.status)) {
      book.availableCopies += 1; await book.save(); loan.returnedAt = new Date();
    }
    loan.status = req.body.status; await loan.save();
    const populated = await loan.populate("user", "email name");
    await sendEmail({
      to: populated.user.email,
      subject: `BookClub loan status: ${loan.status}`,
      text: `Hello ${populated.user.name}, your book request is now ${loan.status}.${loan.dueAt ? ` Due: ${loan.dueAt.toDateString()}.` : ""}`,
    });
    res.json({ success: true, loan });
  } catch (error) { next(error); }
});

router.post("/:id/renew", async (req, res, next) => {
  try {
    const loan = await Loan.findOne({ _id: req.params.id, user: req.user.id, status: "Borrowed" });
    if (!loan || loan.renewals >= 2) return res.status(400).json({ success: false, message: "This loan cannot be renewed" });
    loan.renewals += 1; loan.dueAt = new Date(loan.dueAt.getTime() + 14 * 86400000); await loan.save();
    res.json({ success: true, loan });
  } catch (error) { next(error); }
});

module.exports = router;
