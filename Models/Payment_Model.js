import mongoose from "mongoose";

const PaymentSchema = new mongoose.Schema({
  OrderDate: { type: Date, default: Date.now },
  PaymentId: { type: String, required: true },
  Amount: { type: Number, required: true },
  cartItems: { type: Array, default: [] },
  UserAddress: { type: Object },
  PayStatus: { type: String, default: "Success" },
  refilledToCart: { type: Boolean, default: false },
  OrderStatus: { type: String, default: "Placed" }

});

export const Payment_Model = mongoose.model("Payment", PaymentSchema);
