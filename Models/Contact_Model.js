import mongoose from "mongoose";

const Contact_Schema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  message: { type: String, required: true },
}, { timestamps: true });

export const contact_model = mongoose.model("Contact", Contact_Schema);
