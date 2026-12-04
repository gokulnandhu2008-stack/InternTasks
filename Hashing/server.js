import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./route/authRoutes.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
mongoose.set("sanitizeFilter", true);

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Hello from the server!");
});

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not set in the .env file.");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Atlas Connected");

    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);

    const servers = error.reason?.servers;
    if (servers instanceof Map) {
      for (const [address, server] of servers) {
        if (server.error?.message) {
          console.error(`MongoDB connection to ${address} failed: ${server.error.message}`);
        }
      }
    }

    console.error("Check that the Atlas cluster is active, your IP is allowed, and DNS/network access is available.");
    process.exitCode = 1;
  }
}

startServer();