import mongoose from "mongoose";

const kpiSchema = new mongoose.Schema(
  {
    title: String,
    value: mongoose.Schema.Types.Mixed,
    change: String,
    icon: String,
    color: String,
  },
  { _id: true }
);

const bookSchema = new mongoose.Schema(
  {
    title: String,
    borrowCount: Number,
    rating: Number,
  },
  { _id: true }
);

const analyticsSchema = new mongoose.Schema(
  {
    kpis: [kpiSchema],
    topBooks: [bookSchema],
    activities: [String],
  },
  { timestamps: true }
);

export default mongoose.model("Analytics", analyticsSchema);