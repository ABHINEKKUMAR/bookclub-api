// const express = require("express");
// const Library = require("../models/Library");

// const router = express.Router();

// /* GET ALL */

// router.get("/", async (req, res) => {
//   const libraries =
//     await Library.find();

//   res.json(libraries);
// });

// /* CREATE */

// router.post("/", async (req, res) => {
//   const library =
//     await Library.create(req.body);

//   res.status(201).json(library);
// });

// /* UPDATE */

// router.put("/:id", async (req, res) => {
//   const library =
//     await Library.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true }
//     );

//   res.json(library);
// });

// /* DELETE */

// router.delete("/:id", async (req, res) => {
//   await Library.findByIdAndDelete(
//     req.params.id
//   );

//   res.json({
//     success: true,
//   });
// });

// module.exports = router;


const express = require("express");
const Library = require("../models/Library");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

/* GET ALL */
router.get("/", async (req, res) => {
  try {
    const libraries = await Library.find();

    res.json(libraries);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* CREATE */
router.post("/", auth, allowRoles("admin", "librarian"), async (req, res) => {
  try {
    const library = await Library.create(
      req.body
    );

    res.status(201).json(library);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* UPDATE */
router.put("/:id", auth, allowRoles("admin", "librarian"), async (req, res) => {
  try {
    const library =
      await Library.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(library);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* DELETE */
router.delete("/:id", auth, allowRoles("admin"), async (req, res) => {
  try {
    await Library.findByIdAndDelete(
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
