
import { useState } from "react";
import {
    Users,
    Search,
    Trash2,
    Eye,
    X,
    Mail,
    User
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function AdminUsers() {
    const { users, deleteUser } = useAuth();

    const [search, setSearch] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);

    // Display only customers, not admin accounts
    const customers = users.filter(user => user.role === "customer");

    // Search customers
    const filteredUsers = customers.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );

    const handleDelete = (id, name) => {
        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${name}?`
        );

        if (confirmDelete) {
            deleteUser(id);
            setSelectedUser(null);
        }
    };

    return (
        <div className="manage-users">

            <div className="admin-page-heading">
                <div>
                    <h1>Manage Users</h1>
                    <p>View and manage registered ShopEase customers.</p>
                </div>
            </div>

            {/* User Statistics */}
            <div className="users-summary-card">
                <div className="users-summary-icon">
                    <Users size={27} />
                </div>

                <div>
                    <p>Total Customers</p>
                    <h2>{customers.length}</h2>
                </div>
            </div>

            {/* Search */}
            <div className="users-table-card">

                <div className="users-table-header">
                    <h3>Customer List ({filteredUsers.length})</h3>

                    <div className="users-search">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* Customers Table */}
                <div className="table-responsive">
                    <table className="admin-product-table">

                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Email Address</th>
                                <th>Account Type</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredUsers.map(user => (
                                <tr key={user.id}>

                                    <td>
                                        <div className="user-name-cell">
                                            <div className="user-small-avatar">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <strong>{user.name}</strong>
                                        </div>
                                    </td>

                                    <td>{user.email}</td>

                                    <td>
                                        <span className="customer-role">
                                            Customer
                                        </span>
                                    </td>

                                    <td>
                                        <div className="product-actions">

                                            <button
                                                className="edit-product-btn"
                                                title="View customer"
                                                onClick={() => setSelectedUser(user)}
                                            >
                                                <Eye size={17} />
                                            </button>

                                            <button
                                                className="delete-product-btn"
                                                title="Delete customer"
                                                onClick={() =>
                                                    handleDelete(user.id, user.name)
                                                }
                                            >
                                                <Trash2 size={17} />
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="no-products">
                                        <Users size={32} />
                                        <p>No customers found.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>
            </div>

            {/* Customer Details Modal */}
            {selectedUser && (
                <div className="product-modal-overlay">

                    <div className="product-modal">

                        <div className="product-modal-header">
                            <h2>Customer Details</h2>

                            <button onClick={() => setSelectedUser(null)}>
                                <X size={21} />
                            </button>
                        </div>

                        <div className="user-detail-avatar">
                            {selectedUser.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="user-detail-item">
                            <User size={19} />
                            <div>
                                <label>Customer Name</label>
                                <p>{selectedUser.name}</p>
                            </div>
                        </div>

                        <div className="user-detail-item">
                            <Mail size={19} />
                            <div>
                                <label>Email Address</label>
                                <p>{selectedUser.email}</p>
                            </div>
                        </div>

                        <div className="user-detail-item">
                            <Users size={19} />
                            <div>
                                <label>Account Type</label>
                                <p>Customer</p>
                            </div>
                        </div>

                        <button
                            className="save-product-btn"
                            onClick={() => setSelectedUser(null)}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default AdminUsers;
