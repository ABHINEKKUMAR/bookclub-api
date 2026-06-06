// const express = require("express");

// const router = express.Router();

// router.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "Reviews API",
//   });
// });

// module.exports = router;



const express = require("express");
const Review = require("../models/Review");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");
const User = require("../models/User");

const router = express.Router();

/* GET ALL */

router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find();

    res.json(reviews);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* CREATE */

router.post("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const review = await Review.create({
      reviewerName: user.name,
      bookTitle: req.body.bookTitle,
      rating: req.body.rating,
      comment: req.body.comment,
      status: "Pending",
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* UPDATE */

router.put("/:id", auth, allowRoles("admin", "editor"), async (req, res) => {
  try {
    const review =
      await Review.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(review);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* DELETE */

router.delete("/:id", auth, allowRoles("admin", "editor"), async (req, res) => {
  try {
    await Review.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
