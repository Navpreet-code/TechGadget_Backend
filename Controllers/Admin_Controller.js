import { admin_model } from "../Models/Admin_Model.js";
import bcrypt from "bcryptjs";
import { product_model } from "../Models/Product_Model.js";
import { Payment_Model } from "../Models/Payment_Model.js";

// Admin Register
export const AdminRegister = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  try {
    const exists = await admin_model.findOne({ email });
    if (exists) {
      return res.status(400).json({ success: false, message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = new admin_model({ email, password: hashedPassword });
    await newAdmin.save();

    return res.json({ success: true, message: "Admin registered successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// Admin login
export const Adminlogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  try {
    const admin = await admin_model.findOne({ email });
    if (!admin) {
      return res.status(404).json({ success: false, message: "Email does not exist" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid password" });
    }

    return res.json({ success: true, message: "Login successful" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// Dashboard Statistics
export const DashboardStats = async (req, res) => {
  try {
    // ===== 🟪 Basic Totals =====
    const totalProducts = await product_model.countDocuments();
    const payments = await Payment_Model.find();

    const totalPayments = payments.length;
    const totalRevenue = payments.reduce((sum, p) => sum + (p.Amount || 0), 0);

    // ===== 📅 Daywise Orders, Revenue & Products =====
    const dailySales = {};

    for (const p of payments) {
      if (!p.OrderDate) continue;

      const date = new Date(p.OrderDate);
      const dayLabel = date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      });

      if (!dailySales[dayLabel]) {
        dailySales[dayLabel] = {
          day: dayLabel,
          orders: 0,
          revenue: 0,
          products: new Set(),
        };
      }

      dailySales[dayLabel].orders += 1;
      dailySales[dayLabel].revenue += p.Amount || 0;

      // 🔹 Extract product names directly from cartItems
      if (Array.isArray(p.cartItems)) {
        for (const item of p.cartItems) {
          if (item.Title || item.name || item.ProductName) {
            dailySales[dayLabel].products.add(item.Title || item.name || item.ProductName);
          }
        }
      }
    }

    const dailySalesArray = Object.values(dailySales)
      .map((entry) => ({
        ...entry,
        products: Array.from(entry.products).length > 0
          ? Array.from(entry.products)
          : ["Unknown"],
      }))
      .sort((a, b) => {
        const [dayA, monthA] = a.day.split(" ");
        const [dayB, monthB] = b.day.split(" ");
        const dateA = new Date(`${monthA} ${dayA}, ${new Date().getFullYear()}`);
        const dateB = new Date(`${monthB} ${dayB}, ${new Date().getFullYear()}`);
        return dateA - dateB;
      });

    // ===== 🟩 Monthly Orders & Revenue =====
    const monthlySales = {};

    payments.forEach((p) => {
      if (!p.OrderDate) return;

      const date = new Date(p.OrderDate);
      const month = date.toLocaleString("default", { month: "short" });

      if (!monthlySales[month]) {
        monthlySales[month] = { month, orders: 0, revenue: 0 };
      }

      monthlySales[month].orders += 1;
      monthlySales[month].revenue += p.Amount || 0;
    });

    const allMonths = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    const monthlySalesArray = allMonths.map((m) => ({
      month: m,
      orders: monthlySales[m]?.orders || 0,
      revenue: monthlySales[m]?.revenue || 0,
    }));

    // ===== 🟦 Category Breakdown (Pie Chart) =====
    const categories = await product_model.aggregate([
      { $group: { _id: "$Category", count: { $sum: 1 } } },
      { $project: { _id: 0, name: "$_id", value: "$count" } },
    ]);

    // ✅ Send Final Combined Stats
    res.json({
      success: true,
      data: {
        totalProducts,
        totalPayments,
        totalRevenue,
        dailySales: dailySalesArray,
        monthlySales: monthlySalesArray,
        categories,
      },
    });
  } catch (err) {
    console.error("Dashboard Error:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

