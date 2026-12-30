
import { useState } from "react";
import { Package, Plus, Minus, AlertTriangle } from "lucide-react";
import { useProducts } from "../context/ProductContext";

function AdminInventory() {
    const { products, addStock, reduceStock } = useProducts();
    const [quantities, setQuantities] = useState({});

    const handleQuantityChange = (id, value) => {
        setQuantities({
            ...quantities,
            [id]: value
        });
    };

    const handleStockUpdate = (id, type) => {
        const quantity = Number(quantities[id]);

        if (!quantity || quantity <= 0) {
            alert("Please enter a valid quantity.");
            return;
        }

        const product = products.find(item => item.id === id);

        if (type === "add") {
            addStock(id, quantity);
            alert("Stock added successfully!");
        } else {
            if (quantity > (Number(product.stock) || 0)) {
                alert("Not enough stock available!");
                return;
            }

            reduceStock(id, quantity);
            alert("Stock reduced successfully!");
        }

        setQuantities(prev => ({
            ...prev,
            [id]: ""
        }));
    };

    const totalStock = products.reduce(
        (total, product) => total + (Number(product.stock) || 0), 0
    );

    const lowStock = products.filter(
        product => (Number(product.stock) || 0) <= 10
    );

    return (
        <div className="manage-inventory">

            <div className="admin-page-heading">
                <div>
                    <h1>Inventory Management</h1>
                    <p>Monitor and manage your product stock.</p>
                </div>
            </div>

            <div className="inventory-summary">

                <div className="inventory-summary-card">
                    <Package size={25} />
                    <div>
                        <p>Total Products</p>
                        <h2>{products.length}</h2>
                    </div>
                </div>

                <div className="inventory-summary-card">
                    <Package size={25} />
                    <div>
                        <p>Total Stock</p>
                        <h2>{totalStock}</h2>
                    </div>
                </div>

                <div className="inventory-summary-card">
                    <AlertTriangle size={25} />
                    <div>
                        <p>Low Stock Products</p>
                        <h2>{lowStock.length}</h2>
                    </div>
                </div>

            </div>

            <div className="product-table-card">

                <div className="product-table-header">
                    <h3>Product Stock Details</h3>
                </div>

                <div className="table-responsive">
                    <table className="admin-product-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Available Stock</th>
                                <th>Status</th>
                                <th>Update Stock</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map(product => {
                                const stock = Number(product.stock) || 0;

                                return (
                                    <tr key={product.id}>
                                        <td>{product.name}</td>
                                        <td>{product.category}</td>
                                        <td>₹{product.price}</td>

                                        <td>
                                            <strong>{stock}</strong>
                                        </td>

                                        <td>
                                            <span className={
                                                stock === 0
                                                    ? "stock-out"
                                                    : stock <= 10
                                                    ? "stock-low"
                                                    : "stock-available"
                                            }>
                                                {stock === 0
                                                    ? "Out of Stock"
                                                    : stock <= 10
                                                    ? "Low Stock"
                                                    : "In Stock"}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="inventory-actions">
                                                <input
                                                    type="number"
                                                    min="1"
                                                    placeholder="Qty"
                                                    value={quantities[product.id] ?? ""}
                                                    onChange={e =>
                                                        handleQuantityChange(
                                                            product.id,
                                                            e.target.value
                                                        )
                                                    }
                                                />

                                                <button
                                                    className="inventory-add-btn"
                                                    onClick={() =>
                                                        handleStockUpdate(product.id, "add")
                                                    }
                                                    title="Add stock"
                                                >
                                                    <Plus size={16} />
                                                </button>

                                                <button
                                                    className="inventory-reduce-btn"
                                                    onClick={() =>
                                                        handleStockUpdate(product.id, "reduce")
                                                    }
                                                    title="Reduce stock"
                                                    disabled={stock === 0}
                                                >
                                                    <Minus size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}

                            {products.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="no-products">
                                        No products available.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
}

export default AdminInventory;
