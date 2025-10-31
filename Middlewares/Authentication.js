import jwt from 'jsonwebtoken';
import {user_model} from "../Models/User_Model.js";

export const Authentication = async (req,resp,next)=>{
    const token = req.header("Authentication");

    if (!token) return resp.json({Message: "You have to Login Firstly!!"});

    const decoded = jwt.verify(token, "TechGadget");

    const id = decoded.userId;
    console.log("id====", id)
    let User = await user_model.findById(id);
    console.log("User authentication page",User)

    if (!User) return resp.json({Message: "User Does Not Exist!!"});

    req.User = User;
    next();
}