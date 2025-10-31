import { Payment_Model} from "../Models/Payment_Model.js";
import mongoose from "mongoose";
// CREATE Payment after success
export const CreatePayment = async (req, res) => {
  try {
    const { PaymentId, Amount, cartItems, UserAddress, PayStatus } = req.body;

    if (!PaymentId || !Amount) {
      return res.status(400).json({ success: false, message: "PaymentId and Amount are required" });
    }

    const payment = new Payment_Model({
      PaymentId,
      Amount,
      cartItems,
      UserAddress,
      PayStatus: PayStatus || "Success",
    });

    await payment.save();
    res.status(201).json({
      success: true,
      message: "Payment saved successfully!",
      payment,
    });
  } catch (error) {
    console.error("Payment Save Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ✅ GET payments (admin)
export const GetAllPayments = async (req, res) => {
  try {
    const payments = await Payment_Model.find().sort({ OrderDate: -1 });
    res.status(200).json({ success: true, count: payments.length, payments });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};


// Get Payment
export const GetPaymentById = async(req,resp)=>{
  resp.json({payment:req.User})
}

// User Order
export const UserOrder = async (req, res) => {
  try {
    const userId = req.User._id.toString(); // ✅ convert ObjectId → string
    console.log("Logged-in User ID:", userId);

    const orders = await Payment_Model.find({
      "UserAddress.UserId": userId, // ✅ match string to string
    }).sort({ OrderDate: -1 });

    console.log("Orders ===>", orders);

    if (!orders || orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No orders found for this user.",
      });
    }

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch user orders.",
      error: error.message,
    });
  }
};

// OrderStatus (MyOrder)
export const UpdateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: "Status field is required" });
    }

    const validStatuses = ["Placed", "Shipped", "Delivered", "Cancelled", "Returned"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    console.log("Updating Order:", id, "to Status:", status);

    const updatedOrder = await Payment_Model.findByIdAndUpdate(
      id,
      { OrderStatus: status }, 
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    console.log("✅ Updated Order Document:", updatedOrder);

    res.status(200).json({
      success: true,
      message: `Order status updated to "${status}" successfully`,
      order: updatedOrder
    });
  } catch (error) {
    console.error("❌ Error updating status:", error);
    res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
};
