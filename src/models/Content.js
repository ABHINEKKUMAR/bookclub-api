const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    type: {
      type: String,
      enum: ["Page", "Article", "Announcement"],
      default: "Page",
    },
    excerpt: { type: String, default: "", trim: true },
    body: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Draft", "Published", "Archived"],
      default: "Draft",
    },
    publishedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Content", contentSchema);
