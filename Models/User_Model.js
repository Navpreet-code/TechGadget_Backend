import mongoose from "mongoose";

// Register Model 
// Note: Login Model is not Require
const Register=new mongoose.Schema({
    name:{type:String, require:true},
    email:{type:String, require:true, unique:true},
    password:{type:String, require:true},
})

export const user_model= mongoose.model('Register',Register)

