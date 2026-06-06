const express = require("express");
const mongoose = require("mongoose");
const Club = require("../models/Club");
const ClubPost = require("../models/ClubPost");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const clubs = await Club.find()
      .populate("currentBook", "title author coverImage")
      .sort({ meetingDate: 1, createdAt: -1 });
    res.json({ success: true, clubs });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const club = await Club.findById(req.params.id).populate("currentBook", "title author coverImage description").populate("members", "name avatar");
    if (!club) return res.status(404).json({ success: false, message: "Club not found" });
    const posts = await ClubPost.find({ club: club._id }).populate("author", "name avatar").sort({ createdAt: -1 });
    res.json({ success: true, club, posts });
  } catch (error) { next(error); }
});

router.post("/:id/join", auth, async (req, res, next) => {
  try {
    const club = await Club.findByIdAndUpdate(req.params.id, { $addToSet: { members: req.user.id } }, { new: true });
    club.memberCount = club.members.length; await club.save();
    res.json({ success: true, club });
  } catch (error) { next(error); }
});

router.delete("/:id/join", auth, async (req, res, next) => {
  try {
    const club = await Club.findByIdAndUpdate(req.params.id, { $pull: { members: req.user.id } }, { new: true });
    club.memberCount = club.members.length; await club.save();
    res.json({ success: true, club });
  } catch (error) { next(error); }
});

router.post("/:id/posts", auth, async (req, res, next) => {
  try {
    const club = await Club.findOne({ _id: req.params.id, members: req.user.id });
    if (!club) return res.status(403).json({ success: false, message: "Join the club before posting" });
    const post = await ClubPost.create({ club: club._id, author: req.user.id, body: req.body.body });
    await post.populate("author", "name avatar");
    res.status(201).json({ success: true, post });
  } catch (error) { next(error); }
});

router.post("/", auth, allowRoles("admin", "club-host"), async (req, res, next) => {
  try {
    const club = await Club.create(req.body);
    await club.populate("currentBook", "title author coverImage");
    res.status(201).json({ success: true, club });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", auth, allowRoles("admin", "club-host"), async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid club ID" });
    }
    const club = await Club.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("currentBook", "title author coverImage");
    if (!club) {
      return res.status(404).json({ success: false, message: "Club not found" });
    }
    res.json({ success: true, club });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", auth, allowRoles("admin", "club-host"), async (req, res, next) => {
  try {
    const club = await Club.findByIdAndDelete(req.params.id);
    if (!club) {
      return res.status(404).json({ success: false, message: "Club not found" });
    }
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
