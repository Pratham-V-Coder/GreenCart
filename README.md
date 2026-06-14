🛒 GreenCart
A full-stack Grocery E-Commerce application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). GreenCart simulates a real-world online grocery shopping platform with separate experiences for customers and sellers.
✨ Features
Customer
• User registration and secure login
• Browse products by category
• Add to cart and place orders
• Pay via Stripe (online payment) or Cash on Delivery (COD)
• View order history
• Manage delivery addresses
• Receive automated email confirmation after placing an order
Seller
• Dedicated seller dashboard
• Add, edit, and manage products
• Upload product images
• View and manage incoming customer orders
• Track inventory
🔐 Authentication & Authorization
• JWT-based authentication for both customers and sellers
• Role-Based Access Control (RBAC) to protect customer and seller routes
💳 Payments
• Stripe integration for secure online payments
• Cash on Delivery (COD) option
🖼️ Media Handling
• Product image uploads handled via Multer
• Image storage and delivery via Cloudinary
📦 Order Workflow

1. Customer places an order (Stripe payment or COD)
2. Payment is verified (or COD is confirmed)
3. Order is created and stored in the database
4. Product inventory is updated
5. A confirmation email is sent to the customer
   🛠️ Tech Stack
   Layer Technology
   Frontend React.js, Vite, Tailwind CSS
   Backend Node.js, Express.js
   Database MongoDB, Mongoose
   Authentication JWT, Role-Based Access Control
   Payments Stripe
   File Uploads Multer, Cloudinary
   Email Nodemailer
   📁 Project Structure
   GreenCart/
   ├── client/ # React frontend
   │ └── src/
   │ ├── Component/
   │ ├── Context/
   │ ├── Pages/
   │ └── assets/
   ├── Server/ # Express backend
   │ ├── Configs/
   │ ├── Controllers/
   │ ├── Middleware/
   │ ├── Models/
   │ ├── Routes/
   │ └── Utils/
   └── README.md
   ⚙️ Getting Started
   Prerequisites
   • Node.js (v18 or higher)
   • MongoDB Atlas account (or local MongoDB instance)
   • Cloudinary account
   • Stripe account
6. Clone the repository
   git clone https://github.com/Pratham-V-Coder/GreenCart.git
   cd GreenCart
7. Backend Setup
   cd Server
   npm install
   Create a .env file inside the Server folder with the following variables:
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   STRIPE_SECRET_KEY=your_stripe_secret_key
   SMTP_USER=your_email
   SMTP_PASS=your_email_password_or_app_password
   Run the backend server:
   npm run server
8. Frontend Setup
   cd ../client
   npm install
   Create a .env file inside the client folder with:
   VITE_BACKEND_URL=http://localhost:4000
   VITE_CURRENCY=₹
   Run the frontend:
   npm run dev
   🚀 Usage
   • Visit the frontend URL (default: http://localhost:5173)
   • Register as a customer to browse and order products
   • Access the seller dashboard via the seller login route to manage products and orders
   💡 Key Learnings
   This project focuses on integrating multiple services — authentication, payments, file uploads, inventory management, and email notifications — into a single, reliable, and scalable full-stack application architecture.
   📄 License
   This project is open source and available for learning purposes.
