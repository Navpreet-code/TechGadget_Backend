import express from "express";
import { AddCart, ClearCart, DecreaseQty, RemoveCart, UserCart } from "../Controllers/Cart_Controller.js";
import { Authentication } from "../Middlewares/Authentication.js";

const router = express.Router()
   
router.post("/AddCarts",Authentication,AddCart);  //AddCart
router.get("/UserCarts",Authentication,UserCart);  //UserCart
router.delete("/RemoveCarts/:ProductId",Authentication,RemoveCart);  //RemoveCart
router.delete("/ClearCarts",Authentication,ClearCart);  //ClearCart
router.post("/DecreaseQty",Authentication, DecreaseQty);  //Decrement Product Quantity

export default router;