const express = require("express");
const mongoose = require("mongoose");
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/stats/overview", async (req, res, next) => {
  try {
    const [totalBooks, availableBooks, borrowedBooks, reservedBooks, amazonBooks] =
      await Promise.all([
        Book.countDocuments(),
        Book.countDocuments({ status: "Available" }),
        Book.countDocuments({ status: "Borrowed" }),
        Book.countDocuments({ status: "Reserved" }),
        Book.countDocuments({ source: "Amazon" }),
      ]);
    res.json({ success: true, totalBooks, availableBooks, borrowedBooks, reservedBooks, amazonBooks });
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const search = req.query.search?.trim() || "";
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const query = search
      ? { $or: ["title", "author", "category", "isbn"].map((field) => ({ [field]: { $regex: search, $options: "i" } })) }
      : {};
    const [total, books] = await Promise.all([
      Book.countDocuments(query),
      Book.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    ]);
    res.json({ success: true, total, page, limit, totalPages: Math.ceil(total / limit), books });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid book ID" });
    }
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, book });
  } catch (error) {
    next(error);
  }
});

router.post("/", auth, allowRoles("admin", "editor", "librarian"), async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, book });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", auth, allowRoles("admin", "editor", "librarian"), async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, book });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", auth, allowRoles("admin", "editor"), async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
