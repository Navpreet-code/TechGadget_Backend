import express from "express";
import { addContact, getContacts } from "../Controllers/Contact_Controller.js"; 

const router = express.Router();

// Public route - form submit
router.post("/AddContact", addContact);

// Admin route - view all contacts
router.get("/GetContacts", getContacts);

export default router;
