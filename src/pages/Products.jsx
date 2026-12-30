
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, X, Heart } from "lucide-react";

// import products from "../data/products";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Products() {
    const { addToCart } = useCart();

    const {
        addToWishlist,
        removeFromWishlist,
        isInWishlist
    } = useWishlist();

    // Search state
    const [searchTerm, setSearchTerm] = useState("");

    // Category filter from URL
    const [searchParams, setSearchParams] = useSearchParams();

    const selectedCategory = searchParams.get("category") || "All";

    // Sorting state
    const [sortOption, setSortOption] = useState("default");

    const { products } = useProducts();

    // Filter products by category and search
    const filteredProducts = products
        .filter((product) => {
            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());

            return matchesCategory && matchesSearch;
        })

        // Sort products
        .sort((a, b) => {
            if (sortOption === "low-high") {
                return a.price - b.price;
            }

            if (sortOption === "high-low") {
                return b.price - a.price;
            }

            if (sortOption === "name") {
                return a.name.localeCompare(b.name);
            }

            return 0;
        });

    // Handle category selection
    const handleCategoryChange = (category) => {
        if (category === "All") {
            setSearchParams({});
        } else {
            setSearchParams({ category });
        }
    };

    // Clear all filters
    const handleClearFilters = () => {
        setSearchTerm("");
        setSearchParams({});
        setSortOption("default");
    };

    // Toggle Wishlist
    const handleWishlist = (product) => {
        if (isInWishlist(product.id)) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <main className="page-container">

            {/* Page Heading */}
            <h1 className="page-title">Our Products</h1>

            <p className="page-description">
                Explore our collection of products.
            </p>

            {/* Search Bar */}
            <div className="product-search">

                <Search size={20} />

                <input
                    type="text"
                    placeholder="Search products by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                {searchTerm && (
                    <button
                        className="clear-search"
                        onClick={() => setSearchTerm("")}
                        title="Clear search"
                    >
                        <X size={18} />
                    </button>
                )}

            </div>

            {/* Sorting */}
            <div className="sort-container">

                <label htmlFor="sort">Sort By:</label>

                <select
                    id="sort"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                >
                    <option value="default">Default</option>

                    <option value="low-high">
                        Price: Low to High
                    </option>

                    <option value="high-low">
                        Price: High to Low
                    </option>

                    <option value="name">
                        Name: A to Z
                    </option>
                </select>

            </div>

            {/* Category Filters */}
            <div className="filter-buttons">

                {["All", "Electronics", "Fashion", "Accessories"].map(
                    (category) => (

                        <button
                            key={category}
                            className={
                                selectedCategory === category
                                    ? "filter-btn active"
                                    : "filter-btn"
                            }
                            onClick={() => handleCategoryChange(category)}
                        >
                            {category}
                        </button>

                    )
                )}

            </div>

            {/* Product Count */}
            <p className="results-count">
                {filteredProducts.length} product(s) found
            </p>

            {/* Product Cards */}
            <div className="product-grid">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map((product) => (

                        <div className="product-card" key={product.id}>

                            {/* Product Image */}
                            <div className="product-image-container">

                                <Link to={`/products/${product.id}`}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />
                                </Link>

                                {/* Wishlist Button */}
                                <button
                                    className="wishlist-btn"
                                    onClick={() => handleWishlist(product)}
                                    title={
                                        isInWishlist(product.id)
                                            ? "Remove from Wishlist"
                                            : "Add to Wishlist"
                                    }
                                >
                                    <Heart
                                        size={22}
                                        fill={
                                            isInWishlist(product.id)
                                                ? "#e11d48"
                                                : "none"
                                        }
                                        color={
                                            isInWishlist(product.id)
                                                ? "#e11d48"
                                                : "#64748b"
                                        }
                                    />
                                </button>

                            </div>

                            {/* Product Information */}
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
                                    Add to Cart
                                </button>

                            </div>

                        </div>

                    ))

                ) : (

                    /* No Products Found */
                    <div className="no-products">

                        <h2>No products found</h2>

                        <p>
                            Try another product name or category.
                        </p>

                        <button
                            className="primary-btn"
                            onClick={handleClearFilters}
                        >
                            Clear Filters
                        </button>

                    </div>

                )}

            </div>

        </main>
    );
}

export default Products;
