
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    stock: {
        type: Number,
        required: true
    },

    availability: {
        type: String,
        enum: ["Available", "Out of Stock"],
        required: true
    },

    imageUrl: {
        type: String,
        default: ""
    },

    imagePublicId: {
        type: String,
        default: ""
    }
});

const Product = mongoose.model("Product", productSchema);

export default Product;
