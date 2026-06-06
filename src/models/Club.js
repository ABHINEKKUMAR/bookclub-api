const mongoose = require("mongoose");

const clubSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    currentBook: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      default: null,
    },
    host: { type: String, required: true, trim: true },
    meetingDate: Date,
    meetingLink: { type: String, default: "", trim: true },
    memberCount: { type: Number, default: 0, min: 0 },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    status: {
      type: String,
      enum: ["Active", "Paused", "Completed"],
      default: "Active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Club", clubSchema);
