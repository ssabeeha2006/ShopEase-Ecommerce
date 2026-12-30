
import { useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X
} from "lucide-react";

import { useProducts } from "../context/ProductContext";
import { useCategories } from "../context/CategoryContext";

function AdminProducts() {

    const {
        products,
        addProduct,
        updateProduct,
        deleteProduct
    } = useProducts();

    const { categories } = useCategories();

    const emptyForm = {
        name: "",
        category: "",
        price: "",
        image: "",
        description: ""
    };

    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState(emptyForm);

    // Search products
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Open Add Product form
    const openAddForm = () => {
        setEditId(null);
        setFormData(emptyForm);
        setShowForm(true);
    };

    // Open Edit Product form
    const openEditForm = (product) => {
        setEditId(product.id);

        setFormData({
            ...product,
            price: String(product.price)
        });

        setShowForm(true);
    };

    // Save or Update Product
    const handleSubmit = (e) => {
        e.preventDefault();

        const product = {
            ...formData,
            name: formData.name.trim(),
            price: Number(formData.price)
        };

        if (!product.name || !product.category) {
            alert("Please fill all required fields.");
            return;
        }

        if (editId !== null) {
            updateProduct({
                ...product,
                id: editId
            });

            alert("Product updated successfully!");
        } else {
            addProduct(product);

            alert("Product added successfully!");
        }

        setFormData(emptyForm);
        setEditId(null);
        setShowForm(false);
    };

    // Delete Product
    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (confirmDelete) {
            deleteProduct(id);
        }
    };

    return (
        <div className="manage-products">

            {/* Page Heading */}
            <div className="admin-page-heading">
                <div>
                    <h1>Manage Products</h1>
                    <p>Add, edit and manage your store products.</p>
                </div>

                <button
                    className="add-product-btn"
                    onClick={openAddForm}
                >
                    <Plus size={18} />
                    Add Product
                </button>
            </div>

            {/* Product Table */}
            <div className="product-table-card">

                <div className="product-table-header">

                    <h3>All Products ({products.length})</h3>

                    <div className="product-search">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                </div>

                <div className="table-responsive">

                    <table className="admin-product-table">

                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredProducts.map(product => (

                                <tr key={product.id}>

                                    <td>
                                        <div className="admin-product-info">

                                            <img
                                                src={product.image}
                                                alt={product.name}
                                            />

                                            <span>{product.name}</span>

                                        </div>
                                    </td>

                                    <td>{product.category}</td>

                                    <td>
                                        ₹{product.price.toLocaleString("en-IN")}
                                    </td>

                                    <td>
                                        <div className="product-actions">

                                            <button
                                                className="edit-product-btn"
                                                onClick={() => openEditForm(product)}
                                                title="Edit Product"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                className="delete-product-btn"
                                                onClick={() => handleDelete(product.id)}
                                                title="Delete Product"
                                            >
                                                <Trash2 size={17} />
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))}

                            {filteredProducts.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="no-products">
                                        No products found.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* Add / Edit Product Modal */}
            {showForm && (

                <div className="product-modal-overlay">

                    <div className="product-modal">

                        <div className="product-modal-header">

                            <h2>
                                {editId !== null
                                    ? "Edit Product"
                                    : "Add New Product"}
                            </h2>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                            >
                                <X size={21} />
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            {/* Product Name */}
                            <label>Product Name</label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter product name"
                                required
                            />

                            {/* Dynamic Category */}
                            <label>Category</label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Select Category
                                </option>

                                {categories.map(category => (

                                    <option
                                        key={category.id}
                                        value={category.name}
                                    >
                                        {category.name}
                                    </option>

                                ))}

                            </select>

                            {categories.length === 0 && (
                                <p className="category-warning">
                                    No categories available. Please add a category first.
                                </p>
                            )}

                            {/* Price */}
                            <label>Price (₹)</label>

                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Enter price"
                                min="1"
                                required
                            />

                            {/* Image */}
                            <label>Image URL</label>

                            <input
                                type="url"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="Paste product image URL"
                                required
                            />

                            {/* Description */}
                            <label>Description</label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter product description"
                                rows="3"
                                required
                            />

                            {/* Form Buttons */}
                            <div className="product-modal-actions">

                                <button
                                    type="button"
                                    className="cancel-product-btn"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-product-btn"
                                    disabled={categories.length === 0}
                                >
                                    {editId !== null
                                        ? "Update Product"
                                        : "Save Product"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default AdminProducts;
