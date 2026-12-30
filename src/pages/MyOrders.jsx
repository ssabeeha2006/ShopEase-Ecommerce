
import { Package, ShoppingBag, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useOrders } from "../context/OrderContext";
import { useAuth } from "../context/AuthContext";

function MyOrders() {
    const { orders } = useOrders();
    const { currentUser } = useAuth();

    // Display only the logged-in customer's orders
    const myOrders = orders.filter(
        order => order.email === currentUser?.email
    );

    const getStatusClass = (status) => {
        switch (status) {
            case "Delivered":
                return "status-delivered";
            case "Shipped":
                return "status-shipped";
            case "Processing":
                return "status-processing";
            case "Cancelled":
                return "status-cancelled";
            default:
                return "status-pending";
        }
    };

    return (
        <main className="my-orders-page">
            <div className="my-orders-container">

                <div className="my-orders-heading">
                    <div>
                        <h1>My Orders</h1>
                        <p>Track and manage your purchases.</p>
                    </div>

                    <Link to="/profile" className="orders-back-link">
                        <ArrowLeft size={17} />
                        Back to Profile
                    </Link>
                </div>

                <div className="my-orders-summary">
                    <div>
                        <ShoppingBag size={25} />
                        <div>
                            <h3>{myOrders.length}</h3>
                            <p>Total Orders</p>
                        </div>
                    </div>
                </div>

                {myOrders.length === 0 ? (
                    <div className="empty-orders">
                        <Package size={55} />
                        <h2>No Orders Yet</h2>
                        <p>Your purchased products will appear here.</p>
                        <Link to="/products" className="shop-now-btn">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="my-orders-list">
                        {myOrders.slice().reverse().map(order => (
                            <div className="my-order-card" key={order.id}>

                                <div className="my-order-top">
                                    <div>
                                        <h3>Order #ORD-{String(order.id).slice(-6)}</h3>
                                        <p>Placed on {order.orderDate}</p>
                                    </div>

                                    <span className={`order-status ${getStatusClass(order.status)}`}>
                                        {order.status}
                                    </span>
                                </div>

                                <div className="my-order-products">
                                    {order.items?.map(item => (
                                        <div className="my-order-product" key={item.id}>
                                            <div>
                                                <h4>{item.name}</h4>
                                                <p>Quantity: {item.quantity}</p>
                                            </div>

                                            <strong>
                                                ₹{Number(item.price * item.quantity).toLocaleString("en-IN")}
                                            </strong>
                                        </div>
                                    ))}
                                </div>

                                <div className="my-order-bottom">
                                    <span>Order Total</span>
                                    <h3>
                                        ₹{Number(order.total).toLocaleString("en-IN")}
                                    </h3>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

            </div>
        </main>
    );
}

export default MyOrders;
