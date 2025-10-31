import { contact_model } from "../Models/Contact_Model.js";

// =======================
// 📩 Add New Contact Message
// =======================
export const addContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate fields
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Optional: Check for duplicate email (if you want unique messages per user)
    const existing = await contact_model.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "This email has already submitted a message",
      });
    }

    // Save contact
    const newContact = new contact_model({ name, email, message });
    await newContact.save();

    return res.status(201).json({
      success: true,
      message: "Message received successfully!",
      data: newContact,
    });
  } catch (error) {
    console.error("Error saving contact:", error);
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
      error: error.message,
    });
  }
};

// =======================
// 📜 Get All Contact Messages (Admin Side)
// =======================
export const getContacts = async (req, res) => {
  try {
    const contacts = await contact_model.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ success: false, message: "Failed to fetch contacts" });
  }
};
