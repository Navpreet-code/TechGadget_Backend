import express from "express";
import { AddReview, GetReviews } from "../Controllers/Review_Controller.js";

const router = express.Router();

// POST → Add new review
router.post("/AddReview", AddReview);

// GET → Get all reviews
router.get("/GetReviews", GetReviews);

export default router;
