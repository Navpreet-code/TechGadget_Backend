import express from "express";
import { AllUsers, ChangePassword, ForgotPassword, Login, Profile, Register, send_email, UserPassword} from "../Controllers/User_Controller.js";
import { Authentication } from "../Middlewares/Authentication.js";

const router = express.Router()

router.post("/Register",Register); //Register
router.post("/Login",Login);       //Login
router.get("/UserData",AllUsers);  //AllUsers   
router.post("/ForgotPassword", ForgotPassword);  //Forgot Password   
router.post("/ChangePassword", ChangePassword);  //Change Password   
router.post("/OTP", send_email);  //OTP  
router.get("/Profile",Authentication, Profile);  //UserProfile   
router.put("/UserPassword",UserPassword);  //UserPassword  

export default router;