
import express from "express";
import mongoose from "mongoose";
import User from "../model/User.js";

const router = express.Router();

// Test user route
router.get("/test", (req, res) => {
    res.status(200).json({
        message: "User route working successfully"
    });
});

// Add new user
router.post("/", async (req, res) => {
    try {
        const { name, email, phone, age, role } = req.body;

        if (!name || !email || !phone || age === undefined) {
            return res.status(400).json({
                message: "Please provide name, email, phone and age"
            });
        }

        const newUser = new User({
            name,
            email,
            phone,
            age,
            role
        });

        const savedUser = await newUser.save();

        res.status(201).json({
            message: "User added successfully",
            user: savedUser
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Get all users
router.get("/", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json({
            message: "Users fetched successfully",
            users
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get user by ID
router.get("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User details fetched successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

export default router;
