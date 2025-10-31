import mongoose from "mongoose";

const Review_Schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const review_model = mongoose.model("Review", Review_Schema);
