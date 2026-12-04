
import express from "express";
import multer from "multer";
import Complaint from "../models/Complaint.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

// MULTER CONFIGURATION
const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed"));
        }
    }
});

// STUDENT SUBMITS A COMPLAINT WITH OPTIONAL IMAGE
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Student"),
    upload.single("image"),
    async (req, res) => {
        try {
            const { title, description, category } = req.body;

            if (!title || !description || !category) {
                return res.status(400).json({
                    message: "Please enter all required fields"
                });
            }

            const allowedCategories = [
                "Facilities",
                "Classroom",
                "Campus Services"
            ];

            if (!allowedCategories.includes(category)) {
                return res.status(400).json({
                    message: "Invalid complaint category"
                });
            }

            let imageUrl = "";

            // Upload image to Cloudinary if provided
            if (req.file) {
                imageUrl = await new Promise((resolve, reject) => {
                    const stream = cloudinary.uploader.upload_stream(
                        { folder: "college_complaints" },
                        (error, result) => {
                            if (error) {
                                reject(error);
                            } else {
                                resolve(result.secure_url);
                            }
                        }
                    );

                    stream.end(req.file.buffer);
                });
            }

            // Save complaint in MongoDB
            const complaint = await Complaint.create({
                title,
                description,
                category,
                image: imageUrl,
                submittedBy: req.user.id
            });

            res.status(201).json({
                message: "Complaint submitted successfully",
                complaint
            });

        } catch (error) {
            res.status(500).json({
                message: "Failed to submit complaint",
                error: error.message
            });
        }
    }
);

// STUDENT VIEWS OWN COMPLAINTS
router.get(
    "/my",
    authMiddleware,
    roleMiddleware("Student"),
    async (req, res) => {
        try {
            const complaints = await Complaint.find({
                submittedBy: req.user.id
            }).sort({ createdAt: -1 });

            res.status(200).json({
                message: "Your complaints fetched successfully",
                complaints
            });

        } catch (error) {
            res.status(500).json({
                message: "Failed to fetch complaints",
                error: error.message
            });
        }
    }
);

// ADMIN VIEWS ALL COMPLAINTS
router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    async (req, res) => {
        try {
            const complaints = await Complaint.find()
                .populate("submittedBy", "name email")
                .populate("assignedTo", "name email")
                .sort({ createdAt: -1 });

            res.status(200).json({
                message: "All complaints fetched successfully",
                complaints
            });

        } catch (error) {
            res.status(500).json({
                message: "Failed to fetch complaints",
                error: error.message
            });
        }
    }
);

// ADMIN UPDATES COMPLAINT STATUS
router.patch(
    "/:id/status",
    authMiddleware,
    roleMiddleware("Admin"),
    async (req, res) => {
        try {
            const { status } = req.body;

            const allowedStatuses = [
                "Pending",
                "In Progress",
                "Resolved"
            ];

            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    message: "Invalid complaint status"
                });
            }

            const complaint = await Complaint.findByIdAndUpdate(
                req.params.id,
                { status },
                { new: true, runValidators: true }
            );

            if (!complaint) {
                return res.status(404).json({
                    message: "Complaint not found"
                });
            }

            res.status(200).json({
                message: "Complaint status updated successfully",
                complaint
            });

        } catch (error) {
            res.status(500).json({
                message: "Failed to update complaint status",
                error: error.message
            });
        }
    }
);

export default router;
