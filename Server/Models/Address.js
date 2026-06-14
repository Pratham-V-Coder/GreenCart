import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    }, // If using ObjectId
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipcode: { type: String, required: true }, // Changed to String
    country: { type: String, required: true },
    phone: { type: String, required: true },
  },
  { timestamps: true },
);

const Address =
  mongoose.models.address || mongoose.model("address", addressSchema);

export default Address;
