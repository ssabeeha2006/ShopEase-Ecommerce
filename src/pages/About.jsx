
import { Link } from "react-router-dom";

function About() {

    return (
        <main className="about-page">

            {/* Hero section */}

            <section className="about-hero">

                <p className="about-subtitle">ABOUT US</p>

                <h1>
                    Making Online Shopping
                    <span> Simple & Enjoyable</span>
                </h1>

                <p>
                    Welcome to ShopEase – your destination for
                    quality products, great prices and a
                    convenient shopping experience.
                </p>

                <Link to="/products" className="primary-btn">
                    Explore Products →
                </Link>

            </section>


            {/* Company introduction */}

            <section className="about-intro">

                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
                        alt="Online shopping experience"
                    />
                </div>

                <div className="about-text">

                    <h2>Who We Are</h2>

                    <p>
                        ShopEase is an online shopping platform
                        designed to make shopping easy,
                        convenient and enjoyable for everyone.
                    </p>

                    <p>
                        We bring a variety of products together
                        in one place, allowing customers to
                        explore, compare and shop with ease.
                    </p>

                    <p>
                        Our goal is to provide a smooth shopping
                        experience through a simple interface,
                        quality products and customer-focused service.
                    </p>

                </div>

            </section>


            {/* Mission and Vision */}

            <section className="mission-section">

                <div className="mission-card">

                    {/* <span>🎯</span> */}

                    <h2>Our Mission</h2>

                    <p>
                        To make online shopping accessible,
                        simple and convenient by offering
                        quality products and a user-friendly
                        shopping experience.
                    </p>

                </div>

                <div className="mission-card">

                    {/* <span>🌟</span> */}

                    <h2>Our Vision</h2>

                    <p>
                        To become a trusted online shopping
                        destination that brings customers
                        and products together.
                    </p>

                </div>

            </section>


            {/* Why choose us */}

            <section className="why-section">

                <h2>Why Choose ShopEase?</h2>

                <p className="why-description">
                    We focus on making every shopping experience better.
                </p>

                <div className="why-grid">

                    <div className="why-card">
                        <span>🛍️</span>
                        <h3>Wide Collection</h3>
                        <p>
                            Explore different categories
                            of products in one place.
                        </p>
                    </div>

                    <div className="why-card">
                        <span>💰</span>
                        <h3>Affordable Prices</h3>
                        <p>
                            Discover products at
                            attractive prices.
                        </p>
                    </div>

                    <div className="why-card">
                        <span>🔒</span>
                        <h3>Easy Shopping</h3>
                        <p>
                            Enjoy a simple and
                            convenient shopping journey.
                        </p>
                    </div>

                    <div className="why-card">
                        <span>💬</span>
                        <h3>Customer Support</h3>
                        <p>
                            We are here to help with
                            your shopping questions.
                        </p>
                    </div>

                </div>

            </section>

        </main>
    );
}

export default About;
