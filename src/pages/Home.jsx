
import { Link } from "react-router-dom";
import { Truck, ShieldCheck, Award } from "lucide-react";
import { PackageCheck, CreditCard, BadgeCheck } from "lucide-react";
import { useProducts } from "../context/ProductContext";

function Home() {
    const { products } = useProducts();

    return (
        <main className="home-page">

            <section className="hero">

                <div className="hero-content">

                    <p className="hero-subtitle">
                        WELCOME TO SHOPEASE
                    </p>

                    <h1>
                        Discover Your
                        <span> Perfect Style</span>
                    </h1>

                    <p>
                        Explore quality products at amazing prices.
                        Find everything you need in one place.
                    </p>

                    <Link to="/products" className="shop-btn">
                        Shop Now →
                    </Link>

                </div>

            </section>

<section className="features">
    <div className="feature-card">
        <PackageCheck className="feature-icon" />
        <h3>Free Delivery</h3>
        <p>Enjoy convenient delivery.</p>
    </div>

    <div className="feature-card">
        <CreditCard className="feature-icon" />
        <h3>Secure Payment</h3>
        <p>Safe and secure checkout.</p>
    </div>

    <div className="feature-card">
        <BadgeCheck className="feature-icon" />
        <h3>Quality Products</h3>
        <p>Shop quality products with confidence.</p>
    </div>
</section>

        </main>
    );
}

export default Home;
