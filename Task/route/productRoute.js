
import express from "express";
import multer from "multer";
import mongoose from "mongoose";
import Product from "../model/Product.js";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

// Multer configuration
const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed"));
        }
    }
});

// Upload image to Cloudinary
const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: "products" },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );

        stream.end(fileBuffer);
    });
};

// POST - Add product with image
router.post("/", upload.single("image"), async (req, res) => {
    let uploadedImage;

    try {
        const { name, price, category, stock, availability } = req.body;

        if (!name || price === undefined || !category ||
            stock === undefined || !availability) {
            return res.status(400).json({
                message: "All product fields are required"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please select a product image"
            });
        }

        uploadedImage = await uploadToCloudinary(req.file.buffer);

        const product = new Product({
            name,
            price,
            category,
            stock,
            availability,
            imageUrl: uploadedImage.secure_url,
            imagePublicId: uploadedImage.public_id
        });

        const savedProduct = await product.save();

        res.status(201).json({
            message: "Product added successfully",
            product: savedProduct
        });

    } catch (error) {
        if (uploadedImage) {
            await cloudinary.uploader.destroy(uploadedImage.public_id)
                .catch(() => {});
        }

        res.status(400).json({ message: error.message });
    }
});

// GET - All products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE - Only product image
router.delete("/:id/image", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        if (product.imagePublicId) {
            await cloudinary.uploader.destroy(product.imagePublicId);
        }

        product.imageUrl = "";
        product.imagePublicId = "";

        await product.save();

        res.json({
            message: "Product image deleted successfully",
            product
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT - Update/replace product image
router.put("/:id/image", upload.single("image"), async (req, res) => {
    let newImage;

    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please select a new image"
            });
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Upload new image first
        newImage = await uploadToCloudinary(req.file.buffer);

        const oldImagePublicId = product.imagePublicId;

        product.imageUrl = newImage.secure_url;
        product.imagePublicId = newImage.public_id;

        await product.save();

        // Delete old image after successful database update
        if (oldImagePublicId) {
            await cloudinary.uploader.destroy(oldImagePublicId)
                .catch((error) => {
                    console.error("Old image cleanup failed:", error.message);
                });
        }

        res.json({
            message: "Product image updated successfully",
            product
        });

    } catch (error) {
        if (newImage?.public_id) {
            await cloudinary.uploader.destroy(newImage.public_id)
                .catch(() => {});
        }

        res.status(500).json({ message: error.message });
    }
});

// DELETE - Entire product and its Cloudinary image
router.delete("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (product.imagePublicId) {
            await cloudinary.uploader.destroy(product.imagePublicId);
        }

        await Product.findByIdAndDelete(req.params.id);

        res.json({
            message: "Product and image deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
