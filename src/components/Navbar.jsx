
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

import {
    Heart,
    ShoppingCart,
    User,
    LogIn,
    UserPlus,
    LogOut
} from "lucide-react";

function Navbar() {

    const { cartCount } = useCart();
    const { wishlist } = useWishlist();

    const { currentUser, logout } = useAuth();

    const navigate = useNavigate();

    const navItems = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Categories", path: "/categories" },
        { name: "About Us", path: "/about" },
        { name: "Contact", path: "/contact" }
    ];

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header className="navbar">

            <Link to="/" className="logo">
                <span className="logo-icon">S</span>
                ShopEase
            </Link>

            <nav>
                <ul className="nav-links">

                    {navItems.map((item) => (
                        <li key={item.name}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    isActive ? "active-link" : ""
                                }
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}

                </ul>
            </nav>

            <div className="nav-actions">

                <Link to="/wishlist" className="icon-btn" title="Wishlist">
                    <Heart size={20} />
                    <span className="cart-count">
                        {wishlist.length}
                    </span>
                </Link>

                <Link to="/cart" className="icon-btn" title="Shopping Cart">
                    <ShoppingCart size={20} />
                    <span className="cart-count">
                        {cartCount}
                    </span>
                </Link>

                {currentUser ? (

                    <>
                        <Link
                            to="/profile"
                            className="icon-btn"
                            title="Profile"
                        >
                            <User size={20} />
                        </Link>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            <LogOut size={17} />
                            Logout
                        </button>
                    </>

                ) : (

                    <>
                        <Link to="/login" className="login-nav-btn">
                            {/* <LogIn size={17} /> */}
                            Login
                        </Link>

                        <Link to="/register" className="register-nav-btn">
                            {/* <UserPlus size={17} /> */}
                            Sign Up
                        </Link>
                    </>

                )}

            </div>

        </header>
    );
}

export default Navbar;
