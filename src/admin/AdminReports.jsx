
import { useOrders } from "../context/OrderContext";
import {
    IndianRupee,
    ShoppingBag,
    Package,
    TrendingUp,
    Download,
    FileBarChart
} from "lucide-react";

function AdminReports() {
    const { orders } = useOrders();

    // Summary calculations
    const totalRevenue = orders.reduce(
        (sum, order) => sum + Number(order.total || 0),
        0
    );

    const totalOrders = orders.length;

    const averageOrderValue = totalOrders
        ? totalRevenue / totalOrders
        : 0;

    const totalItemsSold = orders.reduce(
        (sum, order) =>
            sum +
            (order.items || []).reduce(
                (itemSum, item) =>
                    itemSum + Number(item.quantity || 0),
                0
            ),
        0
    );

    // Top selling products
    const productSales = {};

    orders.forEach(order => {
        (order.items || []).forEach(item => {
            const key = item.id ?? item.name;

            if (!productSales[key]) {
                productSales[key] = {
                    name: item.name,
                    quantity: 0,
                    revenue: 0
                };
            }

            productSales[key].quantity += Number(item.quantity || 0);
            productSales[key].revenue +=
                Number(item.price || 0) * Number(item.quantity || 0);
        });
    });

    const topProducts = Object.values(productSales)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

    // Order status summary
    const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

    const statusData = statuses.map(status => ({
        name: status,
        count: orders.filter(
            order => order.status?.toLowerCase() === status.toLowerCase()
        ).length
    }));

    // Monthly sales report
    const getOrderDate = (value) => {
        if (!value) return null;

        // Supports ISO dates and Indian dates such as 30/12/2026
        const parts = String(value).split("/");

        if (parts.length === 3) {
            const [day, month, year] = parts;
            return new Date(Number(year), Number(month) - 1, Number(day));
        }

        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? null : date;
    };

    const monthlySales = Array.from({ length: 12 }, (_, index) => ({
        month: new Date(2026, index).toLocaleString("en-IN", {
            month: "short"
        }),
        revenue: 0
    }));

    orders.forEach(order => {
        const date = getOrderDate(order.orderDate);

        if (date && date.getFullYear() === 2026) {
            monthlySales[date.getMonth()].revenue += Number(order.total || 0);
        }
    });

    const maxSales = Math.max(
        ...monthlySales.map(item => item.revenue),
        1
    );

    // Export CSV
    const exportReport = () => {
        const rows = [
            ["Product", "Units Sold", "Revenue"],
            ...topProducts.map(product => [
                product.name,
                product.quantity,
                product.revenue
            ])
        ];

        const csvContent = rows
            .map(row =>
                row.map(value =>
                    `"${String(value).replace(/"/g, '""')}"`
                ).join(",")
            )
            .join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "ShopEase-Sales-Report.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    const formatCurrency = amount =>
        `₹${Number(amount).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;

    const reportCards = [
        {
            title: "Total Revenue",
            value: formatCurrency(totalRevenue),
            icon: IndianRupee
        },
        {
            title: "Total Orders",
            value: totalOrders,
            icon: ShoppingBag
        },
        {
            title: "Average Order Value",
            value: formatCurrency(averageOrderValue),
            icon: TrendingUp
        },
        {
            title: "Items Sold",
            value: totalItemsSold,
            icon: Package
        }
    ];

    return (
        <div className="admin-reports">

            <div className="reports-header">
                <div>
                    <h1>Reports & Analytics</h1>
                    <p>Track your store performance and sales.</p>
                </div>

                <button
                    className="export-report-btn"
                    onClick={exportReport}
                    disabled={topProducts.length === 0}
                >
                    <Download size={18} />
                    Export CSV
                </button>
            </div>

            {/* Summary Cards */}
            <div className="reports-summary">
                {reportCards.map((card, index) => {
                    const Icon = card.icon;

                    return (
                        <div className="report-card" key={index}>
                            <div className="report-icon">
                                <Icon size={23} />
                            </div>

                            <div>
                                <p>{card.title}</p>
                                <h2>{card.value}</h2>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Monthly Sales */}
            <div className="report-section">
                <div className="report-section-heading">
                    <div>
                        <h2>Monthly Sales Report</h2>
                        <p>Sales performance during 2026</p>
                    </div>
                    <FileBarChart size={24} />
                </div>

                <div className="monthly-chart">
                    {monthlySales.map((item, index) => (
                        <div className="chart-column" key={index}>
                            <span className="chart-value">
                                {item.revenue > 0
                                    ? formatCurrency(item.revenue)
                                    : ""}
                            </span>

                            <div className="chart-bar-area">
                                <div
                                    className="chart-bar"
                                    style={{
                                        height: `${item.revenue > 0
                                            ? Math.max(
                                                (item.revenue / maxSales) * 100,
                                                4
                                            )
                                            : 0}%`
                                    }}
                                />
                            </div>

                            <span className="chart-month">
                                {item.month}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Sections */}
            <div className="reports-bottom-grid">

                {/* Top Products */}
                <div className="report-section">
                    <h2>Top Selling Products</h2>
                    <p className="report-subtitle">
                        Products with the highest units sold
                    </p>

                    {topProducts.length === 0 ? (
                        <p className="report-empty">
                            No product sales available yet.
                        </p>
                    ) : (
                        <div className="report-table-wrapper">
                            <table className="report-table">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Units Sold</th>
                                        <th>Revenue</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {topProducts.map((product, index) => (
                                        <tr key={index}>
                                            <td>{product.name}</td>
                                            <td>{product.quantity}</td>
                                            <td>{formatCurrency(product.revenue)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Order Status */}
                <div className="report-section">
                    <h2>Order Status Summary</h2>
                    <p className="report-subtitle">
                        Current status of customer orders
                    </p>

                    <div className="status-report-list">
                        {statusData.map(item => (
                            <div className="status-report-item" key={item.name}>
                                <span>{item.name}</span>
                                <strong>{item.count}</strong>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default AdminReports;
