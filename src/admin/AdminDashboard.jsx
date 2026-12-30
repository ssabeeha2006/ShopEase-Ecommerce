
import {
    Package,
    ShoppingBag,
    Users,
    IndianRupee,
    Boxes
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";
import { useOrders } from "../context/OrderContext";

function AdminDashboard() {

    const { currentUser, users } = useAuth();
    const { products } = useProducts();
    const { orders } = useOrders();

    // Dashboard calculations
    const totalProducts = products.length;

    const totalStock = products.reduce(
        (total, product) => total + Number(product.stock || 0),
        0
    );

    const totalOrders = orders.length;

    const totalCustomers = users.filter(
        user => user.role === "customer"
    ).length;

    const totalSales = orders.reduce(
        (total, order) => total + Number(order.total || 0),
        0
    );

    const dashboardCards = [
        {
            title: "Total Products",
            value: totalProducts,
            icon: Package
        },
        {
            title: "Total Stock",
            value: totalStock,
            icon: Boxes
        },
        {
            title: "Total Orders",
            value: totalOrders,
            icon: ShoppingBag
        },
        {
            title: "Total Customers",
            value: totalCustomers,
            icon: Users
        },
        {
            title: "Total Sales",
            value: `₹${totalSales.toLocaleString("en-IN")}`,
            icon: IndianRupee
        }
    ];

    return (
        <main className="page-container">

            <h1 className="page-title">
                Admin Dashboard
            </h1>

            <p className="page-description">
                Welcome back, {currentUser?.name || "Admin"}!
                Manage your ShopEase store here.
            </p>

            <div className="admin-dashboard-grid">

                {dashboardCards.map(card => {
                    const Icon = card.icon;

                    return (
                        <div
                            className="admin-stat-card"
                            key={card.title}
                        >
                            <div className="admin-stat-icon">
                                <Icon size={25} />
                            </div>

                            <div>
                                <p>{card.title}</p>
                                <h2>{card.value}</h2>
                            </div>
                        </div>
                    );
                })}

            </div>

        </main>
    );
}

export default AdminDashboard;
