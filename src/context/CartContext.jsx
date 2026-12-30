import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const saveCart = (updatedCart) => {
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const addToCart = (product) => {
        const existing = cart.find(item => item.id === product.id);

        if (existing) {
            increaseQuantity(product.id);
        } else {
            saveCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const increaseQuantity = (id) => {
        const updatedCart = cart.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );

        saveCart(updatedCart);
    };

    const decreaseQuantity = (id) => {
        const updatedCart = cart.map(item =>
            item.id === id && item.quantity > 1
                ? { ...item, quantity: item.quantity - 1 }
                : item
        );

        saveCart(updatedCart);
    };

    const removeFromCart = (id) => {
        saveCart(cart.filter(item => item.id !== id));
    };

    const clearCart = () => {
        saveCart([]);
    };

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const cartTotal = cart.reduce(
        (total, item) => total + Number(item.price) * item.quantity, 0
    );

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            increaseQuantity,
            decreaseQuantity,
            removeFromCart,
            clearCart,
            cartCount,
            cartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}