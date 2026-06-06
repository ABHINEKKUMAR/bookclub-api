// const mongoose = require("mongoose");

// const librarySchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//     },

//     manager: {
//       type: String,
//       default: "",
//     },

//     location: {
//       type: String,
//       default: "",
//     },

//     totalBooks: {
//       type: Number,
//       default: 0,
//     },

//     status: {
//       type: String,
//       default: "Active",
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// module.exports = mongoose.model(
//   "Library",
//   librarySchema
// );


const mongoose = require("mongoose");

const librarySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    books: {
      type: Number,
      default: 0,
    },

    members: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Active", "Maintenance"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Library",
  librarySchema
);