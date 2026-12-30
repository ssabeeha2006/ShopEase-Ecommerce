
import { useState } from "react";
import { Eye, Trash2, X, ShoppingBag } from "lucide-react";
import { useOrders } from "../context/OrderContext";

function AdminOrders() {
    const { orders, updateOrderStatus, deleteOrder } = useOrders();

    const [selectedOrder, setSelectedOrder] = useState(null);

    const handleDelete = (id) => {
        if (window.confirm("Delete this order?")) {
            deleteOrder(id);
        }
    };

    return (
        <div className="manage-orders">

            <div className="admin-page-heading">
                <div>
                    <h1>Manage Orders</h1>
                    <p>View and manage customer orders.</p>
                </div>
            </div>

            <div className="product-table-card">

                <div className="product-table-header">
                    <h3>All Orders ({orders.length})</h3>
                </div>

                <div className="table-responsive">
                    <table className="admin-product-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map(order => (
                                <tr key={order.id}>
                                    <td>ORD-{order.id}</td>
                                    <td>{order.customerName}</td>
                                    <td>{order.orderDate}</td>
                                    <td>₹{order.total}</td>

                                    <td>
                                        <select
                                            className="order-status-select"
                                            value={order.status}
                                            onChange={(e) =>
                                                updateOrderStatus(
                                                    order.id,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option>Pending</option>
                                            <option>Processing</option>
                                            <option>Shipped</option>
                                            <option>Delivered</option>
                                            <option>Cancelled</option>
                                        </select>
                                    </td>

                                    <td>
                                        <div className="product-actions">
                                            <button
                                                className="edit-product-btn"
                                                onClick={() => setSelectedOrder(order)}
                                                title="View order"
                                            >
                                                <Eye size={17} />
                                            </button>

                                            <button
                                                className="delete-product-btn"
                                                onClick={() => handleDelete(order.id)}
                                                title="Delete order"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="no-products">
                                        <ShoppingBag size={30} />
                                        <p>No orders available yet.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedOrder && (
                <div className="product-modal-overlay">
                    <div className="product-modal">

                        <div className="product-modal-header">
                            <h2>Order Details</h2>

                            <button onClick={() => setSelectedOrder(null)}>
                                <X size={21} />
                            </button>
                        </div>

                        <p><strong>Order ID:</strong> ORD-{selectedOrder.id}</p>
                        <p><strong>Customer:</strong> {selectedOrder.customerName}</p>
                        <p><strong>Email:</strong> {selectedOrder.email}</p>
                        <p><strong>Date:</strong> {selectedOrder.orderDate}</p>
                        <p><strong>Total:</strong> ₹{selectedOrder.total}</p>
                        <p><strong>Status:</strong> {selectedOrder.status}</p>

                        <h3>Ordered Products</h3>

                        {selectedOrder.items?.map(item => (
                            <p key={item.id}>
                                {item.name} × {item.quantity}
                            </p>
                        ))}

                        <button
                            className="save-product-btn"
                            onClick={() => setSelectedOrder(null)}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default AdminOrders;
