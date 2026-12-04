import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

//GET LOGGED-IN USER PROFILE
router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Profile fetched successfully",
        user:req.user
    });
});

//ADMIN ONLY ROUTE
router.ger("/admin", authMiddleware, authorizeRoles("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin",
            user: req.user
        });
    }
);

//MEMBER ONLY ROUTE
router.ger("/member",authMiddleware, authorizeRoles("members"))