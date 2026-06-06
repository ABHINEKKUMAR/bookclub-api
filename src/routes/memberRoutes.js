// const express = require("express");

// const router = express.Router();

// router.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "Members API",
//   });
// });

// module.exports = router;



const express = require("express");
const Member = require("../models/Member");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

/* GET ALL */

router.get("/", async (req, res) => {
  try {
    const members = await Member.find();

    res.json(members);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* CREATE */

router.post("/", auth, allowRoles("admin", "librarian"), async (req, res) => {
  try {
    const member =
      await Member.create(req.body);

    res.status(201).json(member);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* UPDATE */

router.put("/:id", auth, allowRoles("admin", "librarian"), async (req, res) => {
  try {
    const member =
      await Member.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(member);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* DELETE */

router.delete("/:id", auth, allowRoles("admin"), async (req, res) => {
  try {
    await Member.findByIdAndDelete(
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
