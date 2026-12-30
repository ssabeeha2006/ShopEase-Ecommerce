
import { createContext, useContext, useState } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {

    // Load wishlist from LocalStorage
    const [wishlist, setWishlist] = useState(() => {
        const savedWishlist = localStorage.getItem("wishlist");
        return savedWishlist ? JSON.parse(savedWishlist) : [];
    });

    // Add product to wishlist
    const addToWishlist = (product) => {
        const exists = wishlist.some(
            item => item.id === product.id
        );

        if (!exists) {
            const updatedWishlist = [...wishlist, product];

            setWishlist(updatedWishlist);

            localStorage.setItem(
                "wishlist",
                JSON.stringify(updatedWishlist)
            );
        }
    };

    // Remove product from wishlist
    const removeFromWishlist = (id) => {
        const updatedWishlist = wishlist.filter(
            item => item.id !== id
        );

        setWishlist(updatedWishlist);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(updatedWishlist)
        );
    };

    // Check whether product is already in wishlist
    const isInWishlist = (id) => {
        return wishlist.some(item => item.id === id);
    };

    return (
        <WishlistContext.Provider value={{
            wishlist,
            addToWishlist,
            removeFromWishlist,
            isInWishlist
        }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    return useContext(WishlistContext);
}
