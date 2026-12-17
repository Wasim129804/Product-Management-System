require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, trim: true }
});
const Product = mongoose.model("Product", productSchema);

// Retrieve all products, newest first.
app.get("/api/products", async (req, res) => {
  const products = await Product.find().sort({ _id: -1 });
  res.json(products);
});

// Validate and save one product.
app.post("/api/products", async (req, res) => {
  const { name, price, category } = req.body || {};
  if (typeof name !== "string" || !name.trim() ||
      typeof category !== "string" || !category.trim() ||
      !Number.isFinite(price) || price < 0) {
    return res.status(400).json({ message: "Enter a name, category and valid price." });
  }
  const product = await Product.create({ name, price, category });
  res.status(201).json(product);
});

app.use((error, req, res, next) => {
  if (error.status === 400) return res.status(400).json({ message: "Invalid JSON." });
  res.status(500).json({ message: "Database error. Please try again." });
});

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/productDB";
mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, "127.0.0.1", () => {
      console.log("API running at http://127.0.0.1:5000/api/products");
    });
  })
  .catch(() => {
    console.error("Connection failed. Start MongoDB or check MONGO_URI in backend/.env.");
    process.exit(1);
  });
