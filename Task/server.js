
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import productRoutes from "./route/productRoute.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Product API routes
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
    res.send("Server is running successfully!");
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(process.env.PORT || 5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });
