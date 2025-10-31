import express from "express";
import { AddProduct, DeleteProductById, GetAllCategories, GetProduct, GetProductById, GetProductsByCategory, SearchProducts, UpdateProductById } from "../Controllers/Product_Controller.js";

const router = express.Router()
   
router.post("/AddProducts",AddProduct);  //AddProduct  (Create)
router.get("/GetProducts",GetProduct);  //GetProduct   (Read)
router.get("/GetProductsById/:id",GetProductById);  //GetProductById  (Read by Id)
router.put("/UpdateProductsById/:id",UpdateProductById);  //UpdateProductById (Update)
router.delete("/DeleteProductsById/:id",DeleteProductById);  //DeleteProductById 

router.get("/Search/:query", SearchProducts);
router.get("/GetCategories", GetAllCategories);
router.get("/Category/:category", GetProductsByCategory);

export default router;