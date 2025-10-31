import express from "express";
import { AddAddress, GetAddress, RemoveAddress, UpdateAddress } from "../Controllers/Address_Controller.js";
import { Authentication } from "../Middlewares/Authentication.js";

const router = express.Router()
   
router.post("/AddAddress",Authentication,AddAddress);  //Add Address
router.get("/GetAddress",Authentication,GetAddress,);  //Get Address
router.put("/EditAddress/:id",Authentication,UpdateAddress);  //Update Address
router.delete("/RemoveAddress/:id",Authentication,RemoveAddress);  //Remove Address

export default router;