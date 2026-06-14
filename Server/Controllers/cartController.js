// Update User CartData: /api/cart/update
import User from "../Models/User.js";

export const updateCart = async (req, res) => {
  // ✅ FIXED: was "cartController"
  try {
    const userId = req.user?.id;
    const { cartItems } = req.body;

    console.log("USER ID:", userId);
    console.log("CART:", cartItems);

    if (!userId) {
      return res.json({ success: false, message: "User not authorized" });
    }

    await User.findByIdAndUpdate(userId, { cartItems });

    res.json({ success: true, message: "Cart Updated" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
