import { Link } from "react-router-dom";

const categories = [
    {
        id: 1,
        name: "Electronics",
        description: "Explore gadgets and electronic devices.",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600"
    },
    {
        id: 2,
        name: "Fashion",
        description: "Discover your everyday style.",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600"
    },
    {
        id: 3,
        name: "Accessories",
        description: "Find useful everyday accessories.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    }
];

function Categories() {
    return (
        <main className="page-container">
            <h1 className="page-title">Shop by Category</h1>

            <p className="page-description">
                Explore our collections and find what you love.
            </p>

            <div className="category-grid">
                {categories.map((category) => (
                    <div className="category-card" key={category.id}>
                        <img
                            src={category.image}
                            alt={category.name}
                        />

                        <div className="category-info">
                            <h2>{category.name}</h2>
                            <p>{category.description}</p>

                            <Link
                                to={`/products?category=${category.name}`}
                                className="primary-btn"
                            >
                                Explore Products →
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default Categories;