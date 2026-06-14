import Contact from "../Models/Contact.js";

export const sendMessage = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.json({ success: false, message: "Missing fields" });
    }

    const newMessage = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
    });

    res.json({
      success: true,
      message: "Message saved successfully",
      data: newMessage,
    });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
