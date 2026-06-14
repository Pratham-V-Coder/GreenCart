import express from "express";
import upload from "../Configs/Multer.js";
import authSeller from "../Middleware/authSeller.js";
import {
  addProduct,
  changeStock,
  productById,
  productList,
} from "../Controllers/productController.js";

const productRouter = express.Router();

// ✅ Add Product (Multiple Images Upload)
productRouter.post(
  "/add",
  authSeller,
  upload.array("images", 5), // field name = "images", max 5 files
  addProduct,
);

// ✅ Get All Products
productRouter.get("/list", productList);

// ✅ Get Product by ID
productRouter.get("/id", productById);

// ✅ Change Stock
productRouter.post("/stock", authSeller, changeStock);

export default productRouter;
