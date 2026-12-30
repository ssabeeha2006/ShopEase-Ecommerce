
import { useState } from "react";
import { Plus, Pencil, Trash2, X, FolderOpen } from "lucide-react";
import { useCategories } from "../context/CategoryContext";

function AdminCategories() {
    const { categories, addCategory, updateCategory, deleteCategory } =
        useCategories();

    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [name, setName] = useState("");

    const openAddForm = () => {
        setEditId(null);
        setName("");
        setShowForm(true);
    };

    const openEditForm = (category) => {
        setEditId(category.id);
        setName(category.name);
        setShowForm(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const categoryName = name.trim();

        if (!categoryName) return;

        const duplicate = categories.some(category =>
            category.name.toLowerCase() === categoryName.toLowerCase() &&
            category.id !== editId
        );

        if (duplicate) {
            alert("Category already exists!");
            return;
        }

        if (editId !== null) {
            updateCategory(editId, categoryName);
        } else {
            addCategory(categoryName);
        }

        setName("");
        setShowForm(false);
    };

    const handleDelete = (id) => {
        if (window.confirm("Delete this category?")) {
            deleteCategory(id);
        }
    };

    return (
        <div className="manage-categories">

            <div className="admin-page-heading">
                <div>
                    <h1>Manage Categories</h1>
                    <p>Organize your products into categories.</p>
                </div>

                <button className="add-product-btn" onClick={openAddForm}>
                    <Plus size={18} />
                    Add Category
                </button>
            </div>

            <div className="category-admin-grid">
                {categories.map(category => (
                    <div className="category-admin-card" key={category.id}>
                        <div className="category-admin-icon">
                            <FolderOpen size={25} />
                        </div>

                        <h3>{category.name}</h3>
                        <p>Product Category</p>

                        <div className="category-admin-actions">
                            <button
                                className="edit-product-btn"
                                onClick={() => openEditForm(category)}
                            >
                                <Pencil size={16} />
                                Edit
                            </button>

                            <button
                                className="delete-product-btn"
                                onClick={() => handleDelete(category.id)}
                            >
                                <Trash2 size={16} />
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {showForm && (
                <div className="product-modal-overlay">
                    <div className="product-modal">
                        <div className="product-modal-header">
                            <h2>
                                {editId !== null ? "Edit Category" : "Add Category"}
                            </h2>

                            <button onClick={() => setShowForm(false)}>
                                <X size={21} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <label>Category Name</label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter category name"
                                required
                            />

                            <div className="product-modal-actions">
                                <button
                                    type="button"
                                    className="cancel-product-btn"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button type="submit" className="save-product-btn">
                                    {editId !== null ? "Update" : "Save"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}

export default AdminCategories;

