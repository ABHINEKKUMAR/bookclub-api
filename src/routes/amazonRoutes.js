const express = require("express");
const Book = require("../models/Book");
const { isConfigured, searchAmazonBooks } = require("../services/amazonService");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/status", (req, res) => {
  res.json({ success: true, configured: isConfigured() });
});

router.get("/search", async (req, res, next) => {
  try {
    if (!req.query.q?.trim()) {
      return res.status(400).json({ success: false, message: "Search query is required" });
    }
    const items = await searchAmazonBooks(req.query.q.trim());
    res.json({ success: true, items });
  } catch (error) {
    next(error);
  }
});

router.post("/import", auth, allowRoles("admin", "editor", "librarian"), async (req, res, next) => {
  try {
    const duplicate = await Book.findOne({
      $or: [
        ...(req.body.asin ? [{ amazonAsin: req.body.asin }] : []),
        ...(req.body.isbn ? [{ isbn: req.body.isbn }] : []),
      ],
    });
    if (duplicate) return res.status(409).json({ success: false, message: "This Amazon title is already in the catalog", book: duplicate });
    const book = await Book.create({
      title: req.body.title,
      author: req.body.author || "Unknown",
      category: req.body.category || "Uncategorized",
      isbn: req.body.isbn || "",
      pages: Number(req.body.pages) || 0,
      coverImage: req.body.coverImage || "",
      amazonAsin: req.body.asin || "",
      amazonUrl: req.body.detailUrl || "",
      source: "Amazon",
    });
    res.status(201).json({ success: true, book });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
