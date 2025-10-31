import mongoose from "mongoose";

// Cart Items
const cartItemSchema = new mongoose.Schema({
    ProductId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"product_model",
        require: true,
    },
    Title:{type:String, require:true},
    Price:{type:Number, require:true},
    Quantity:{type:Number, require:true},
    Image:{type:String, require:true}
});

// Cart (Users)
const cartSchema = new mongoose.Schema({
    UserId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user_model",
        require:true,
    },
    items:[cartItemSchema]
})

export const Cart_model = mongoose.model('Cart',cartSchema)