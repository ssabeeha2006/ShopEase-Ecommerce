
import {
    LayoutDashboard,
    Package,
    ShoppingBag,
    Users,
    Tags,
    Boxes,
    FileBarChart,
    Store,
    LogOut
} from "lucide-react";

import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminLayout() {
    const navigate = useNavigate();
    const { currentUser, logout } = useAuth();

    const menuItems = [
        {
            name: "Dashboard",
            path: "/admin/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Products",
            path: "/admin/products",
            icon: Package
        },
        {
            name: "Categories",
            path: "/admin/categories",
            icon: Tags
        },
        {
            name: "Orders",
            path: "/admin/orders",
            icon: ShoppingBag
        },
        {
            name: "Users",
            path: "/admin/users",
            icon: Users
        },
        {
            name: "Inventory",
            path: "/admin/inventory",
            icon: Boxes
        },
        {
            name: "Reports",
            path: "/admin/reports",
            icon: FileBarChart
        }
    ];

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="admin-layout">

            {/* Sidebar */}
            <aside className="admin-sidebar">

                <div className="admin-logo">
                    <Store size={27} />
                    <h2>ShopEase</h2>
                </div>

                <div className="admin-sidebar-heading">
                    ADMIN MENU
                </div>

                <nav className="admin-nav">
                    {menuItems.map(item => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    isActive
                                        ? "admin-nav-link active"
                                        : "admin-nav-link"
                                }
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="admin-sidebar-bottom">
                    <button
                        className="admin-logout-btn"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        <span>Logout</span>
                    </button>
                </div>

            </aside>

            {/* Main Content */}
            <main className="admin-main">

                
<header className="admin-topbar">
    <div className="topbar-left">
        <div className="topbar-title">
            <h2>Welcome back, {currentUser?.name || "Admin"}!</h2>
            <p>Here's what's happening with your store today.</p>
        </div>
    </div>

    <div className="topbar-right">
        <div className="admin-profile">
            <div className="admin-avatar">
                {currentUser?.name?.charAt(0).toUpperCase() || "A"}
            </div>

            <div className="admin-profile-info">
                <strong>{currentUser?.name || "Admin"}</strong>
                <span>Store Administrator</span>
            </div>
        </div>
    </div>
</header>


                <div className="admin-content">
                    <Outlet />
                </div>

            </main>

        </div>
    );
}

export default AdminLayout;
