require("dotenv").config();

const express = require("express");

const cors = require("cors");

const connectDB = require("./config/db");

const adminRoutes = require("./routes/adminRoutes");

const categoryRoutes = require("./routes/categoryRoutes");
const offerRoutes = require("./routes/offerRoutes");
const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const userRoutes = require("./routes/userRoutes");



const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/api/admin", adminRoutes);

app.use("/uploads", express.static("uploads"));

app.use("/api/category", categoryRoutes);

app.use("/uploads", express.static("uploads"));

app.use("/api/products", require("./routes/productRoutes"));

app.use("/api/offers", offerRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/users", userRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server Running on Port ${process.env.PORT}`);
});
