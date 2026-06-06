// // const mongoose = require("mongoose");

// // const bookSchema = new mongoose.Schema(
// //   {
// //     title: {
// //       type: String,
// //       required: true,
// //     },

// //     author: {
// //       type: String,
// //       required: true,
// //     },

// //     category: {
// //       type: String,
// //       required: true,
// //     },

// //     isbn: {
// //       type: String,
// //     },

// //     coverImage: {
// //       type: String,
// //     },

// //     description: {
// //       type: String,
// //     },

// //     status: {
// //       type: String,
// //       default: "Available",
// //     },
// //   },
// //   {
// //     timestamps: true,
// //   }
// // );

// // module.exports = mongoose.model(
// //   "Book",
// //   bookSchema
// // );




// const mongoose = require("mongoose");

// const bookSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     subtitle: {
//       type: String,
//       trim: true,
//     },

//     author: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     publisher: {
//       type: String,
//       trim: true,
//     },

//     category: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     isbn: {
//       type: String,
//       trim: true,
//     },

//     publicationYear: {
//       type: Number,
//     },

//     language: {
//       type: String,
//       default: "English",
//     },

//     pages: {
//       type: Number,
//       default: 0,
//     },

//     coverImage: {
//       type: String,
//       default: "",
//     },

//     description: {
//       type: String,
//       trim: true,
//     },

//     summary: {
//       type: String,
//       trim: true,
//     },

//     quantity: {
//       type: Number,
//       default: 1,
//     },

//     availableCopies: {
//       type: Number,
//       default: 1,
//     },

//     shelfLocation: {
//       type: String,
//       trim: true,
//     },

//     rating: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 5,
//     },

//     tags: [
//       {
//         type: String,
//       },
//     ],

//     status: {
//       type: String,
//       enum: [
//         "Available",
//         "Borrowed",
//         "Reserved",
//         "Lost",
//         "Maintenance",
//       ],
//       default: "Available",
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// module.exports = mongoose.model(
//   "Book",
//   bookSchema
// );


const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    publisher: {
      type: String,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    isbn: {
      type: String,
      trim: true,
      unique: false,
    },

    publicationYear: {
      type: Number,
    },

    language: {
      type: String,
      default: "English",
    },

    pages: {
      type: Number,
      default: 0,
    },

    coverImage: {
      type: String,
      default: "",
    },

    amazonAsin: {
      type: String,
      default: "",
      trim: true,
    },

    amazonUrl: {
      type: String,
      default: "",
      trim: true,
    },

    source: {
      type: String,
      enum: ["Manual", "Amazon"],
      default: "Manual",
    },

    description: {
      type: String,
      trim: true,
    },

    summary: {
      type: String,
      trim: true,
    },

    quantity: {
      type: Number,
      default: 1,
      min: 0,
    },

    availableCopies: {
      type: Number,
      default: 1,
      min: 0,
    },

    shelfLocation: {
      type: String,
      trim: true,
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    status: {
      type: String,
      enum: [
        "Available",
        "Borrowed",
        "Reserved",
        "Lost",
        "Maintenance",
      ],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.Book ||
  mongoose.model("Book", bookSchema);
