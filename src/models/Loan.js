const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    library: { type: mongoose.Schema.Types.ObjectId, ref: "Library", default: null },
    status: { type: String, enum: ["Reserved", "Borrowed", "Returned", "Overdue", "Cancelled"], default: "Reserved" },
    borrowedAt: Date,
    dueAt: Date,
    returnedAt: Date,
    renewals: { type: Number, default: 0, max: 2 },
  },
  { timestamps: true }
);

loanSchema.index({ user: 1, book: 1, status: 1 });
module.exports = mongoose.model("Loan", loanSchema);
