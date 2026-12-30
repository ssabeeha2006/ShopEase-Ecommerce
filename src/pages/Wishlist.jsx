
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function Wishlist() {

    const {
        wishlist,
        removeFromWishlist
    } = useWishlist();

    const { addToCart } = useCart();

    return (
        <main className="page-container">

            <h1 className="page-title">My Wishlist</h1>

            <p className="page-description">
                Your favourite products in one place.
            </p>

            {wishlist.length === 0 ? (

                <div className="empty-wishlist">
                    {/* <Heart size={55} strokeWidth={1.3} /> */}

                    <h2>Your Wishlist is Empty</h2>

                    <p>
                        Save your favourite products here
                        and find them whenever you need.
                    </p>

                    <Link to="/products" className="primary-btn">
                        Explore Products
                    </Link>
                </div>

            ) : (

                <>
                    <p className="results-count">
                        {wishlist.length} favourite product(s)
                    </p>

                    <div className="product-grid">

                        {wishlist.map(product => (

                            <div className="product-card" key={product.id}>

                                <Link to={`/products/${product.id}`}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />
                                </Link>

                                <div className="product-info">

                                    <p className="category">
                                        {product.category}
                                    </p>

                                    <h3>{product.name}</h3>

                                    <h2>₹{product.price}</h2>

                                    <button
                                        className="primary-btn"
                                        onClick={() => addToCart(product)}
                                    >
                                        <ShoppingCart size={17} />
                                        Add to Cart
                                    </button>

                                    <button
                                        className="remove-wishlist-btn"
                                        onClick={() =>
                                            removeFromWishlist(product.id)
                                        }
                                    >
                                        <Trash2 size={17} />
                                        Remove
                                    </button>

                                </div>
                            </div>

                        ))}

                    </div>
                </>

            )}

        </main>
    );
}

export default Wishlist;
