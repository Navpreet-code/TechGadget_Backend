import { review_model } from "../Models/Review_Model.js";

// ✅ Add New Review
export const AddReview = async (req, res) => {
  try {
    const { name, rating, message } = req.body;

    // Validation
    if (!name || !rating || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Create and Save
    const newReview = new review_model({ name, rating, message });
    await newReview.save();

    res.status(201).json({
      success: true,
      message: "Review added successfully!",
      review: newReview,
    });
  } catch (error) {
    console.error("Error adding review:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// ✅ Get All Reviews
export const GetReviews = async (req, res) => {
  try {
    const reviews = await review_model.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, reviews });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ success: false, message: "Failed to fetch reviews", error: error.message });
  }
};
