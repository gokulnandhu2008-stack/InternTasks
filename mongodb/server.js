
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import userRoutes from "./routes/userRoute.js";
import adminRoutes from "./routes/adminRoute.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// User and Admin routes
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

// Connect MongoDB and start server
mongoose.connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => {
    console.log("MongoDB Connection Failed:", err.message);
  });
