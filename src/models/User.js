const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ["admin", "editor", "librarian", "club-host", "reader"],
      default: "reader",
    },
    avatar: { type: String, default: "" },
    bio: { type: String, default: "", maxlength: 500 },
    favoriteGenres: [{ type: String, trim: true }],
    status: { type: String, enum: ["Active", "Suspended"], default: "Active" },
    resetPasswordToken: { type: String, select: false },
    resetPasswordExpires: { type: Date, select: false },
  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
