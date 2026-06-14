import Address from "../Models/Address.js";

// ADD ADDRESS: /api/address/add
export const addAddress = async (req, res) => {
  try {
    const { address } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "User not authorized" });
    }

    if (!address) {
      return res
        .status(400)
        .json({ success: false, message: "Address data missing" });
    }

    // Upsert: update if exists, create if not
    await Address.updateOne(
      { userId },
      { ...address, userId },
      { upsert: true },
    );

    res.json({ success: true, message: "Address added/updated successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET ADDRESS: /api/address/get
export const getAddress = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "User not authorized" });
    }

    const address = await Address.findOne({ userId }); // Assuming one address per user

    if (!address) {
      return res.json({
        success: false,
        message: "Address not found",
        address: null,
      });
    }

    res.json({ success: true, address });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
