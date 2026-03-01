const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const products = [
  { id: 1, name: "Moisturizer", price: 45 },
  { id: 2, name: "Toner", price: 40 },
  { id: 3, name: "Face mask", price: 20 },
  { id: 4, name: "Eye patches", price: 15 },
  { id: 5, name: "Lip mask", price: 30 },
  { id: 6, name: "Serum", price: 25 },
  { id: 7, name: "Cleanser", price: 50 },
  { id: 8, name: "SPF", price: 25 },
  { id: 9, name: "Pimple patches", price: 10 },
  { id: 10, name: "Eye cream", price: 35 },
  { id: 11, name: "Retinol", price: 10 },
  { id: 12, name: "Lip balm", price: 35 }
];

// Request products
app.get("/api/products", (req, res) => {

  res.json(products);
});

// Add to cart
app.post("/api/cart", (req, res) => {

  res.json({ status: "Product added to cart!" });
});

app.listen(3000, () => {
  console.log("Running on port 3000");
});