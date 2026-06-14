import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import connectDB from "./Configs/db.js";
import "dotenv/config";
import userRouter from "./Routes/userRoute.js";
import sellerRouter from "./Routes/sellerRoute.js";
import connectCloudinary from "./Configs/Cloudenary.js";
import productRouter from "./Routes/productRoute.js";
import cartRouter from "./Routes/cartRoute.js";
import addressRouter from "./Routes/addressRoute.js";
import orderRouter from "./Routes/orderRoute.js";
import { stripeWebhooks } from "./Controllers/orderController.js";
import contactRouter from "./Routes/contactRoute.js";

const app = express();
const port = process.env.PORT || 7000;

await connectDB();
await connectCloudinary();

const allowedOrigins = ["http://localhost:5188"];

// ✅ FIXED: stripe webhook before json parser (correct)
app.post("/stripe", express.raw({ type: "application/json" }), stripeWebhooks);

// ✅ FIXED: cors MUST come first before cookieParser and json
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => res.send("API is working"));

app.use("/api/user", userRouter);
app.use("/api/seller", sellerRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/address", addressRouter);
app.use("/api/order", orderRouter);
app.use("/api/contact", contactRouter);

app.listen(port, () => {
  console.log(`The server is running on http://localhost:${port}`);
});


// MONGODB_URI="mongodb://localhost:27017/greencart"