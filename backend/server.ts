import express from "express";
import cors from "cors";

const { calculateRisk, getRecommendedAction } = require("./utils/risk");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    application: "FreshGuard 360",
    message: "FreshGuard API is running",
  });
});

// Product data
app.get("/api/products", (req, res) => {
  const products = [
    {
      id: 1,
      name: "Fresh Milk",
      category: "Dairy",
      stock: 24,
      price: 58,
      expiryDays: 0,
    },
    {
      id: 2,
      name: "Strawberries",
      category: "Fruits",
      stock: 12,
      price: 180,
      expiryDays: 1,
    },
    {
      id: 3,
      name: "Chicken Breast",
      category: "Meat",
      stock: 18,
      price: 320,
      expiryDays: 0,
    },
    {
      id: 4,
      name: "Yogurt",
      category: "Dairy",
      stock: 30,
      price: 45,
      expiryDays: 2,
    },
    {
      id: 5,
      name: "Apples",
      category: "Fruits",
      stock: 42,
      price: 140,
      expiryDays: 5,
    },
  ];

  const productsWithRisk = products.map((product) => {
    const risk = calculateRisk(product.expiryDays, product.stock);
    const action = getRecommendedAction(risk);

    return {
      ...product,
      risk,
      action,
    };
  });

  res.json(productsWithRisk);
});

// Start server
app.listen(PORT, () => {
  console.log(`FreshGuard API running on http://localhost:${PORT}`);
});