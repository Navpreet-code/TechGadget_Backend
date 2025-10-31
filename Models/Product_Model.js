import mongoose from "mongoose";

// Product Model
const Product=new mongoose.Schema({
    Title:{type:String, require:true},
    Description:{type:String,require:true},
    Price:{type:String, require:true},
    Category: {type:String,require:true},
    Quantity: {type:String,require:true},
    Image:{type:String, require:true},
    CreatedAt:{type:Date,default:Date.now},
})

export const product_model= mongoose.model("Products",Product)