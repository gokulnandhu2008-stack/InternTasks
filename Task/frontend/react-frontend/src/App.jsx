
import { useState, useEffect } from "react";
import "./App.css";

function App() {
    const API_URL = "http://localhost:5000/api/products";

    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [stock, setStock] = useState("");
    const [availability, setAvailability] = useState("Available");

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");

    // Get all products
    const getProducts = async () => {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Unable to load products");
            }

            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.log(error.message);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    // Select image and show preview
    const handleImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            if (!file.type.startsWith("image/")) {
                alert("Please select an image file");
                e.target.value = "";
                return;
            }

            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    // Add product and upload image
    const addProduct = async (e) => {
        e.preventDefault();

        if (!image) {
            alert("Please select an image");
            return;
        }

        const formData = new FormData();

        formData.append("name", name);
        formData.append("price", price);
        formData.append("category", category);
        formData.append("stock", stock);
        formData.append("availability", availability);
        formData.append("image", image);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Upload failed");
            }

            alert("Product and image uploaded successfully!");

            setName("");
            setPrice("");
            setCategory("");
            setStock("");
            setAvailability("Available");
            setImage(null);
            setPreview("");

            e.target.reset();
            getProducts();

        } catch (error) {
            alert(error.message);
        }
    };

    // Delete only product image
    const deleteImage = async (id) => {
        if (!window.confirm("Delete only this image?")) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${id}/image`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Image deletion failed");
            }

            alert("Image deleted successfully!");
            getProducts();

        } catch (error) {
            alert(error.message);
        }
    };

    // Update only product image
    const updateImage = async (id, file) => {
        if (!file) {
            return;
        }

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image size must be less than 5 MB");
            return;
        }

        const formData = new FormData();
        formData.append("image", file);

        try {
            const response = await fetch(`${API_URL}/${id}/image`, {
                method: "PUT",
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Image update failed");
            }

            alert("Image updated successfully!");
            getProducts();

        } catch (error) {
            alert(error.message);
        }
    };

    // Delete complete product and its image
    const deleteProduct = async (id) => {
        if (!window.confirm("Are you sure you want to delete the entire product?")) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Delete failed");
            }

            alert("Product and image deleted successfully!");
            getProducts();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="container">

            <h1>Product Management System</h1>

            <form onSubmit={addProduct}>

                <h2>Add New Product</h2>

                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min="0"
                    required
                />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Stock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    min="0"
                    required
                />

                <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                >
                    <option value="Available">Available</option>
                    <option value="Out of Stock">Out of Stock</option>
                </select>

                <label>Choose Product Image</label>

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    required
                />

                {preview && (
                    <img
                        src={preview}
                        alt="Selected product"
                        className="preview"
                    />
                )}

                <button type="submit">
                    Add Product
                </button>

            </form>

            <h2>Product List</h2>

            <div className="products">

                {products.map((product) => (

                    <div className="product" key={product._id}>

                        {product.imageUrl ? (
                            <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="product-image"
                            />
                        ) : (
                            <p>No image available</p>
                        )}

                        <h3>{product.name}</h3>

                        <p>Price: ₹{product.price}</p>
                        <p>Category: {product.category}</p>
                        <p>Stock: {product.stock}</p>
                        <p>Status: {product.availability}</p>

                        {/* Delete only image */}
                        {product.imageUrl && (
                            <button
                                type="button"
                                onClick={() => deleteImage(product._id)}
                            >
                                Delete Image
                            </button>
                        )}

                        {/* Update only image */}
                        <label>Update Image:</label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                updateImage(
                                    product._id,
                                    e.target.files[0]
                                );
                                e.target.value = "";
                            }}
                        />

                        {/* Delete entire product */}
                        <button
                            type="button"
                            onClick={() => deleteProduct(product._id)}
                        >
                            Delete Product
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default App;
