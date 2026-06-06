// // const express = require("express");

// // const router = express.Router();

// // router.get("/", (req, res) => {
// //   res.json({
// //     success: true,
// //     message: "Categories API",
// //   });
// // });

// // module.exports = router;



// const express = require("express");
// const Category = require("../models/Category");

// const router = express.Router();

// /* GET ALL */

// router.get("/", async (req, res) => {
//   try {
//     const categories =
//       await Category.find().sort({
//         createdAt: -1,
//       });

//     res.json(categories);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });

// /* CREATE */

// router.post("/", async (req, res) => {
//   try {
//     const category =
//       await Category.create(req.body);

//     res.status(201).json(category);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });

// /* UPDATE */

// router.put("/:id", async (req, res) => {
//   try {
//     const category =
//       await Category.findByIdAndUpdate(
//         req.params.id,
//         req.body,
//         { new: true }
//       );

//     res.json(category);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });

// /* DELETE */

// router.delete("/:id", async (req, res) => {
//   try {
//     await Category.findByIdAndDelete(
//       req.params.id
//     );

//     res.json({
//       success: true,
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });

// module.exports = router;


const express = require("express");
const mongoose = require("mongoose");
const Category = require("../models/Category");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

/*
=========================================
GET ALL CATEGORIES
=========================================
*/

router.get("/", async (req, res) => {
  try {
    const categories =
      await Category.find().sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/*
=========================================
CREATE CATEGORY
=========================================
*/

router.post("/", auth, allowRoles("admin", "editor"), async (req, res) => {
  try {
    const { name, description } =
      req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message:
          "Category name required",
      });
    }

    const exists =
      await Category.findOne({
        name,
      });

    if (exists) {
      return res.status(400).json({
        success: false,
        message:
          "Category already exists",
      });
    }

    const category =
      await Category.create({
        name,
        description,
      });

    res.status(201).json({
      success: true,
      category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/*
=========================================
UPDATE CATEGORY
=========================================
*/

router.put("/:id", auth, allowRoles("admin", "editor"), async (req, res) => {
  try {
    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID",
      });
    }

    const category =
      await Category.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          returnDocument: "after",
        }
      );

    res.status(200).json({
      success: true,
      category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/*
=========================================
DELETE CATEGORY
=========================================
*/

router.delete("/:id", auth, allowRoles("admin", "editor"), async (req, res) => {
  try {
    await Category.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "Category deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
