import mongoose from "mongoose";

const Admin_Schema=new mongoose.Schema({
    email:{type:String, require:true, unique:true},
    password:{type:String, require:true},
})

export const admin_model= mongoose.model('Admin',Admin_Schema)

