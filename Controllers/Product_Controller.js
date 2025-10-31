import { product_model } from "../Models/Product_Model.js";

// Products (Product_Model)
export const AddProduct= async (req,resp)=>{
    const {Title,Description,Price,Category,Quantity,Image}=req.body;
    try{
        let Product= await new product_model({
            Title,Description,Price,Category,Quantity,Image
        })
        await Product.save()
        resp.json({Message:"Product Added Successfully!!"})
    }
    catch(error){
        resp.json({Message:error.msg})
    }
}

// Get All Products (Product_Model)
export const GetProduct = async(req,resp)=>{
    try{
        let Product= await product_model.find()
        resp.json(Product)
    }
    catch(error){
        resp.json({Message:error.msg})
    }  
}

// Get Products By ID (Product_Model)
export const GetProductById = async(req,resp)=>{
    try {
    const {id}=req.params
    const Product=await product_model.findById(id)
    resp.json(Product)
    } 
    catch (error) {
        resp.json({Message:error.msg})        
    }  
}

// Update Products By ID (Product_Model)
export const UpdateProductById = async (req, res) => {
  try {
    const {id} = req.params;
    const updateData = req.body;

    const Product = await product_model.findByIdAndUpdate(id, updateData, { new: true });
    if (!Product) {
      return res.status(404).json({ Message: "User not found" });
    }
    res.status(200).json({ Message: "Updated User Data", Product });
    } 
    catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ Message: "Server Error", error: error.message });
    }
}

// Delete Products By ID (Product_Model)
export const DeleteProductById = async(req,resp)=>{
    try{
    const {id}=req.params
    const Product = await product_model.findByIdAndDelete(id)
    resp.json(Product)
    }
    catch(error){
    resp.json({Message:error.message})
    }  
}

export const SearchProducts = async (req, res) => {
  try {
    const { query } = req.params; // 🔥 now getting from params

    if (!query || query.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Please enter a search term.",
      });
    }

    const products = await product_model.find({
      Title: { $regex: query, $options: "i" },
    });

    if (products.length === 0) {
      return res.json({
        success: false,
        message: "No products found.",
      });
    }

    res.json({
      success: true,
      message: "Products fetched successfully!",
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};


// ✅ Get All Unique Categories
export const GetAllCategories = async (req, res) => {
  try {
    const categories = await product_model.distinct("Category");
    res.status(200).json({ success: true, categories });
  } catch (error) {
    console.error("Category Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ✅ Get Products by Category
export const GetProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    // Find products that belong to the selected category
    const products = await product_model.find({ Category: category });

    if (products.length === 0) {
      return res.status(200).json({
        success: false,
        message: `No products found in category: ${category}`,
      });
    }

    res.status(200).json({
      success: true,
      count: products.length,
      category,
      products,
    });
  } catch (error) {
    console.error("GetProductsByCategory Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

