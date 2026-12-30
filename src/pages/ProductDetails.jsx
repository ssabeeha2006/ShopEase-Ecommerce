
import { Link, useParams } from "react-router-dom";
import { ShoppingCart, ArrowLeft } from "lucide-react";

import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";

function ProductDetails() {

    const { id } = useParams();

    const { products } = useProducts();
    const { addToCart } = useCart();

    // Find product using its ID
    const product = products.find(
        item => item.id === Number(id)
    );

    // Product not found
    if (!product) {
        return (
            <div className="page-container">
                <h2>Product Not Found</h2>
                <p>This product may have been deleted or is unavailable.</p>

                <Link to="/products" className="back-link">
                    <ArrowLeft size={17} />
                    Back to Products
                </Link>
            </div>
        );
    }

    return (
        <main className="product-details-page">

            <div className="product-details-container">

                <div className="product-details-image">
                    <img
                        src={product.image}
                        alt={product.name}
                    />
                </div>

                <div className="product-details-info">

                    <span className="product-details-category">
                        {product.category}
                    </span>

                    <h1>{product.name}</h1>

                    <h2>
                        ₹{Number(product.price).toLocaleString("en-IN")}
                    </h2>

                    <p className="product-details-description">
                        {product.description}
                    </p>

                    <button
                        className="add-to-cart-btn"
                        onClick={() => addToCart(product)}
                    >
                        <ShoppingCart size={19} />
                        Add to Cart
                    </button>

                    <div className="product-details-back">
                        <Link to="/products">
                            <ArrowLeft size={17} />
                            Back to Products
                        </Link>
                    </div>

                </div>

            </div>

        </main>
    );
}

export default ProductDetails;
