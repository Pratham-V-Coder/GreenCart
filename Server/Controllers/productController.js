import { v2 as cloudinary } from "Cloudinary";
import Product from "../Models/Product.js";

// Add Product : /api/product/add
// Using this function we can add new product in the database.
export const addProduct = async (req, res) => {
  try {
    let productData = JSON.parse(req.body.productData);
    const image = req.files;
    let imagesUrl = await Promise.all(
      image.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      }),
    );
    await Product.create({ ...productData, image: imagesUrl });
    res.json({ success: true, message: "Product Added" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

// Get Product  : /api/product/list
export const productList = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ success: true, products });
    console.log(products);
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

// Get Single Product  : /api/product/id
export const productById = async (req, res) => {
  try {
    const { id } = req.params; // ✅ FIXED

    const product = await Product.findById(id);

    res.json({ success: true, product });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

// Change Product inStock  : /api/product/stock
export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;
    await Product.findByIdAndUpdate(id, { inStock });
    res.json({ success: true, message: "Stock Updated" });
  } catch (error) {  
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
