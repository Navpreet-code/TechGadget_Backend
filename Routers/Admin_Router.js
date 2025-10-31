import express from "express";
import { Adminlogin, AdminRegister, DashboardStats } from "../Controllers/Admin_Controller.js";

const router = express.Router();

// Login route
router.post("/AdminRegister", AdminRegister);
router.post("/Adminlogin", Adminlogin);
router.get("/DashboardStats", DashboardStats);


export default router;
