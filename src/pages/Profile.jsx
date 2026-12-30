
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Edit, Save, X, Package } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Profile() {
    const { currentUser, updateProfile } = useAuth();
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: currentUser?.name || "",
        email: currentUser?.email || ""
    });

    // Update form when currentUser changes
    useEffect(() => {
        setFormData({
            name: currentUser?.name || "",
            email: currentUser?.email || ""
        });
    }, [currentUser]);

    if (!currentUser) {
        return (
            <main className="page-container">
                <div className="empty-profile">
                    <User size={50} />
                    <h2>Please Login First</h2>
                    <p>Login to view your profile.</p>
                    <Link to="/login" className="primary-btn">
                        Login
                    </Link>
                </div>
            </main>
        );
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = (e) => {
        e.preventDefault();

        const result = updateProfile(
            formData.name.trim(),
            formData.email.trim()
        );

        if (!result.success) {
            alert(result.message);
            return;
        }

        setIsEditing(false);
        alert("Profile updated successfully!");
    };

    return (
        <main className="page-container">

            <h1 className="page-title">My Profile</h1>
            <p className="page-description">
                View and manage your account information.
            </p>

            <div className="profile-card">

                <div className="profile-header">
                    <div className="profile-avatar">
                        <User size={35} />
                    </div>

                    <div>
                        <h2>{currentUser.name}</h2>
                        <p>ShopEase Customer</p>
                    </div>
                </div>

                {isEditing ? (

                    <form onSubmit={handleSave} className="profile-form">

                        <div className="auth-input-group">
                            <label>Full Name</label>
                            <input
                                className="profile-input"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-input-group">
                            <label>Email Address</label>
                            <input
                                className="profile-input"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="profile-buttons">
                            <button type="submit" className="primary-btn">
                                <Save size={17} /> Save Changes
                            </button>

                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => {
                                    setFormData({
                                        name: currentUser.name,
                                        email: currentUser.email
                                    });
                                    setIsEditing(false);
                                }}
                            >
                                <X size={17} /> Cancel
                            </button>
                        </div>

                    </form>

                ) : (

                    <div className="profile-details">

                        <div className="profile-detail-item">
                            <User size={20} />
                            <div>
                                <label>Full Name</label>
                                <p>{currentUser.name}</p>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <Mail size={20} />
                            <div>
                                <label>Email Address</label>
                                <p>{currentUser.email}</p>
                            </div>
                        </div>

                        <button
                            className="primary-btn"
                            onClick={() => setIsEditing(true)}
                        >
                            <Edit size={17} /> Edit Profile
                        </button>

                    </div>

                )}

                <div className="profile-extra">
                    <Link to="/orders">
                        <Package size={19} />
                        My Orders
                    </Link>
                </div>

            </div>

        </main>
    );
}

export default Profile;
