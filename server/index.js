import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db/db.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT 

// middleware
app.use(cors());
app.use(express.json());

// routes
app.get("/", (req, res) => {
  res.send("Successfully launched");
});

app.use("/api/products", productRoutes);

// server
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
  connectDB();
});