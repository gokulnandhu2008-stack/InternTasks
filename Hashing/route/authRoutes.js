import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/User.js";

const router = express.Router();

//REGISTER

router.post("/register", async (req, res) => {
     try {
        const {name, email, password, role} = req.body;

        //Validate required fields
        if(!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        //Validate password
        if(password.length < 8){
            return res.status(400).jaso({
                message: "Password must cotain atleat 8 characters"
            });
        }

        //Validate role
        const selectedRole = role || "member";
        if(!["admin", "member"].includes(selectedRole)) {
            return res.status(400).json({
                message: "Role must be either admin or member"
            });
        }
        const normalizedEmail = email.trim().toLowerCase();

        //Check existing user
        const existingUser = await User.findOne({
            email: normalizedEmail
        });


        //Hash password
        const hashedPassword = await bcrypt.hash(password,12);

        //Create User
        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role: selectedRole
        });

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch(error) {
        if(error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }
        console.log(error);

        res.status(500).json({
            message: "Registration failed"
        });
    }
});

export default router;