// const express = require("express");

// const router = express.Router();

// router.get("/stats", (req, res) => {
//   res.json({
//     totalBooks: 0,
//     totalMembers: 0,
//     totalLibraries: 0,
//     totalReviews: 0,
//   });
// });

// module.exports = router;



const express = require("express");

const Book = require("../models/Book");
const Category = require("../models/Category");
const Member = require("../models/Member");
const Library = require("../models/Library");
const Review = require("../models/Review");
const Content = require("../models/Content");
const Club = require("../models/Club");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, allowRoles("admin", "editor", "librarian", "club-host"), async (req, res) => {
  try {
    const [
      totalBooks,
      totalCategories,
      totalMembers,
      totalLibraries,
      totalReviews,
      totalContent,
      totalClubs,
      publishedContent,
      activeClubs,
      pendingReviews,
      recentBooks,
      upcomingClubs,
    ] = await Promise.all([
      Book.countDocuments(),
      Category.countDocuments(),
      Member.countDocuments(),
      Library.countDocuments(),
      Review.countDocuments(),
      Content.countDocuments(),
      Club.countDocuments(),
      Content.countDocuments({ status: "Published" }),
      Club.countDocuments({ status: "Active" }),
      Review.countDocuments({ status: "Pending" }),
      Book.find().sort({ createdAt: -1 }).limit(5).select("title author source status"),
      Club.find({ meetingDate: { $gte: new Date() } }).sort({ meetingDate: 1 }).limit(5).populate("currentBook", "title"),
    ]);

    res.json({
      success: true,
      stats: {
        totalBooks,
        totalCategories,
        totalMembers,
        totalLibraries,
        totalReviews,
        totalContent,
        totalClubs,
        publishedContent,
        activeClubs,
        pendingReviews,
      },
      recentBooks,
      upcomingClubs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
