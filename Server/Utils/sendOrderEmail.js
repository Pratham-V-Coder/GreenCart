import transporter from "../Configs/nodemailer.js";

const sendOrderEmail = async (userEmail, userName, items, orderDate) => {
  const deliveryDate = new Date(orderDate);
  deliveryDate.setDate(deliveryDate.getDate() + 3);

  const formattedDelivery = deliveryDate.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedOrder = new Date(orderDate).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const productRows = items
    .map(
      (item) => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.product.name}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align:center;">${item.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align:right;">₹${item.product.offerPrice * item.quantity}</td>
      </tr>
    `,
    )
    .join("");

  const mailOptions = {
    from: `"GreenCart" <${process.env.SENDER_EMAIL}>`,
    to: userEmail,
    subject: "🛒 Order Confirmed — GreenCart",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        
        <h2 style="color: #4CAF50; text-align: center;">Order Confirmed! 🎉</h2>
        <p style="color: #555;">Hi <strong>${userName}</strong>,</p>
        <p style="color: #555;">Thank you for your order! Here's a summary of what you purchased:</p>

        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <thead>
            <tr style="background-color: #f5f5f5;">
              <th style="padding: 10px; text-align:left;">Product</th>
              <th style="padding: 10px; text-align:center;">Qty</th>
              <th style="padding: 10px; text-align:right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${productRows}
          </tbody>
        </table>

        <p style="color: #555;">📅 <strong>Order Date:</strong> ${formattedOrder}</p>
        <p style="color: #4CAF50; font-size: 16px;">🚚 <strong>Expected Delivery:</strong> ${formattedDelivery}</p>

        <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;" />
        <p style="color: #999; font-size: 12px; text-align: center;">
          This is an automated email from GreenCart. Please do not reply.
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export default sendOrderEmail;
