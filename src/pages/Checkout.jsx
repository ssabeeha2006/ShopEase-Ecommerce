
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";
import { useProducts } from "../context/ProductContext";

function Checkout() {
    const navigate = useNavigate();

    const { cart, cartTotal, clearCart } = useCart();
    const { currentUser } = useAuth();
    const { addOrder } = useOrders();
    const { products, reduceStock } = useProducts();

    const [formData, setFormData] = useState({
        phone: "",
        address: "",
        city: "",
        pincode: "",
        paymentMethod: "Cash on Delivery"
    });

    const [orderPlaced, setOrderPlaced] = useState(false);
    const [placedOrderId, setPlacedOrderId] = useState(null);
    const [error, setError] = useState("");

    // Handle form inputs
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Place order
    const handlePlaceOrder = (e) => {
        e.preventDefault();
        setError("");

        if (!currentUser) {
            navigate("/login");
            return;
        }

        if (cart.length === 0) {
            setError("Your cart is empty.");
            return;
        }

        // Step 1: Check stock availability
        for (const item of cart) {
            const product = products.find(
                product => product.id === item.id
            );

            if (!product) {
                setError(`${item.name} is no longer available.`);
                return;
            }

            if (Number(product.stock) < Number(item.quantity)) {
                setError(
                    `Only ${product.stock} units of ${item.name} are available.`
                );
                return;
            }
        }

        // Step 2: Create order details
        const order = {
            customerName: currentUser.name,
            email: currentUser.email,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            pincode: formData.pincode,
            paymentMethod: formData.paymentMethod,
            total: cartTotal,

            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            }))
        };

        // Step 3: Save order
        const savedOrder = addOrder(order);

        // Step 4: Reduce inventory stock
        cart.forEach(item => {
            reduceStock(item.id, item.quantity);
        });

        // Step 5: Clear cart
        setPlacedOrderId(savedOrder.id);
        clearCart();

        // Step 6: Show success page
        setOrderPlaced(true);
    };

    // Order success page
    if (orderPlaced) {
        return (
            <main className="page-container checkout-success">
                <CheckCircle size={65} />

                <h1>Order Placed Successfully!</h1>

                <p>Thank you for shopping with ShopEase.</p>

                <h3>Order ID: ORD-{placedOrderId}</h3>

                <Link to="/products" className="checkout-btn">
                    Continue Shopping
                </Link>
            </main>
        );
    }

    // Empty cart
    if (cart.length === 0) {
        return (
            <main className="page-container">
                <h2>Your cart is empty.</h2>

                <Link to="/products">
                    Continue Shopping
                </Link>
            </main>
        );
    }

    // Login check
    if (!currentUser) {
        return (
            <main className="page-container">
                <h2>Please login to continue checkout.</h2>

                <Link to="/login" className="checkout-btn">
                    Login
                </Link>
            </main>
        );
    }

    return (
        <main className="page-container">

            <h1 className="page-title">Checkout</h1>

            <p className="page-description">
                Enter your delivery details to place your order.
            </p>

            <div className="checkout-layout">

                {/* Delivery Form */}
                <form
                    className="checkout-form"
                    onSubmit={handlePlaceOrder}
                >
                    <h2>Delivery Information</h2>

                    <label>Full Name</label>
                    <input
                        type="text"
                        value={currentUser.name}
                        disabled
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        value={currentUser.email}
                        disabled
                    />

                    <label>Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9]{10}"
                        title="Enter a valid 10-digit phone number"
                        required
                    />

                    <label>Delivery Address</label>
                    <textarea
                        name="address"
                        placeholder="Enter your complete address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />

                    <label>City</label>
                    <input
                        type="text"
                        name="city"
                        placeholder="Enter city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />

                    <label>Pincode</label>
                    <input
                        type="text"
                        name="pincode"
                        placeholder="Enter 6-digit pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        pattern="[0-9]{6}"
                        title="Enter a valid 6-digit pincode"
                        required
                    />

                    <label>Payment Method</label>
                    <select
                        name="paymentMethod"
                        value={formData.paymentMethod}
                        onChange={handleChange}
                    >
                        <option value="Cash on Delivery">
                            Cash on Delivery
                        </option>

                        <option value="Demo Online Payment">
                            Demo Online Payment
                        </option>
                    </select>

                    {/* Error Message */}
                    {error && (
                        <p style={{
                            color: "red",
                            marginTop: "12px"
                        }}>
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="checkout-btn"
                    >
                        Place Order
                    </button>

                </form>

                {/* Order Summary */}
                <div className="checkout-summary">

                    <h2>Your Order</h2>

                    {cart.map(item => (
                        <div
                            className="checkout-item"
                            key={item.id}
                        >
                            <span>
                                {item.name} × {item.quantity}
                            </span>

                            <strong>
                                ₹{(
                                    Number(item.price) *
                                    item.quantity
                                ).toLocaleString("en-IN")}
                            </strong>
                        </div>
                    ))}

                    <hr />

                    <div className="checkout-item">
                        <strong>Total Amount</strong>

                        <strong>
                            ₹{cartTotal.toLocaleString("en-IN")}
                        </strong>
                    </div>

                </div>

            </div>
        </main>
    );
}

export default Checkout;
