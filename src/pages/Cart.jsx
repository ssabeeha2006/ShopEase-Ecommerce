import { Link } from "react-router-dom";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        cartTotal
    } = useCart();

    if (cart.length === 0) {
        return (
            <main className="page-container">
                <div className="empty-cart">
                    <ShoppingBag size={55} />
                    <h2>Your Cart is Empty</h2>
                    <p>Add some products before proceeding to checkout.</p>
                    <Link to="/products" className="add-to-cart-btn">
                        Continue Shopping
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="page-container">
            <h1 className="page-title">Shopping Cart</h1>
            <p className="page-description">
                Review your products before checkout.
            </p>

            <div className="cart-layout">
                <div className="cart-items">
                    {cart.map(item => (
                        <div className="cart-item" key={item.id}>
                            <img src={item.image} alt={item.name} />

                            <div className="cart-item-info">
                                <h3>{item.name}</h3>
                                <p>₹{Number(item.price).toLocaleString("en-IN")}</p>

                                <div className="quantity-controls">
                                    <button
                                        onClick={() => decreaseQuantity(item.id)}
                                        disabled={item.quantity <= 1}
                                        aria-label="Decrease quantity"
                                    >
                                        <Minus size={16} />
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => increaseQuantity(item.id)}
                                        aria-label="Increase quantity"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                            </div>

                            <div className="cart-item-right">
                                <strong>
                                    ₹{(Number(item.price) * item.quantity).toLocaleString("en-IN")}
                                </strong>

                                <button
                                    className="remove-cart-btn"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    <Trash2 size={17} /> Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <aside className="cart-summary">
                    <h2>Order Summary</h2>

                    <div className="cart-summary-row">
                        <span>Subtotal</span>
                        <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                    </div>

                    <div className="cart-summary-row">
                        <span>Delivery</span>
                        <strong>Free</strong>
                    </div>

                    <hr />

                    <div className="cart-summary-row cart-grand-total">
                        <span>Total</span>
                        <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                    </div>

                    <Link to="/checkout" className="checkout-btn">
                        Proceed to Checkout
                    </Link>
                </aside>
            </div>
        </main>
    );
}

export default Cart;