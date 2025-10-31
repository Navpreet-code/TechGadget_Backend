import express from "express";
import { Authentication } from "../Middlewares/Authentication.js";
import { CreatePayment, GetAllPayments, GetPaymentById, UpdateOrderStatus, UserOrder} from "../Controllers/Payment_Controller.js";
const router = express.Router()
   
router.post("/CreatePayment", CreatePayment);  //Create Payment
router.get("/GetAllPayment", GetAllPayments);  //Get Payment
router.get("/GetPayment", Authentication, GetPaymentById);  //Get Payment
router.get("/UserOrder", Authentication, UserOrder);  //User Order
router.put("/Status/:id", UpdateOrderStatus); // Order Status

export default router;