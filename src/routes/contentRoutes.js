const express = require("express");
const mongoose = require("mongoose");
const Content = require("../models/Content");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();
const makeSlug = (value = "") =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

router.get("/", async (req, res, next) => {
  try {
    const query = req.query.status ? { status: req.query.status } : {};
    const content = await Content.find(query).sort({ updatedAt: -1 });
    res.json({ success: true, content });
  } catch (error) {
    next(error);
  }
});

router.get("/published/:slug", async (req, res, next) => {
  try {
    const content = await Content.findOne({ slug: req.params.slug, status: "Published" });
    if (!content) return res.status(404).json({ success: false, message: "Content not found" });
    res.json({ success: true, content });
  } catch (error) { next(error); }
});

router.post("/", auth, allowRoles("admin", "editor"), async (req, res, next) => {
  try {
    const entry = await Content.create({
      ...req.body,
      slug: makeSlug(req.body.slug || req.body.title),
      publishedAt: req.body.status === "Published" ? new Date() : undefined,
    });
    res.status(201).json({ success: true, content: entry });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", auth, allowRoles("admin", "editor"), async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid content ID" });
    }
    const updates = { ...req.body, slug: makeSlug(req.body.slug || req.body.title) };
    if (req.body.status === "Published" && !req.body.publishedAt) {
      updates.publishedAt = new Date();
    }
    const entry = await Content.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!entry) {
      return res.status(404).json({ success: false, message: "Content not found" });
    }
    res.json({ success: true, content: entry });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", auth, allowRoles("admin", "editor"), async (req, res, next) => {
  try {
    const entry = await Content.findByIdAndDelete(req.params.id);
    if (!entry) {
      return res.status(404).json({ success: false, message: "Content not found" });
    }
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
