
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Register() {

    const navigate = useNavigate();
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (formData.password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        const result = register(
            formData.name.trim(),
            formData.email.trim(),
            formData.password
        );

        if (!result.success) {
            setError(result.message);
            return;
        }

        alert("Account created successfully!");
        navigate("/");
    };

    return (
        <main className="auth-page">

            <div className="auth-card">

                <div className="auth-heading">
                    <div className="auth-icon">
                        <UserPlus size={28} />
                    </div>

                    <h1>Create Account</h1>

                    <p>
                        Join ShopEase and start shopping today.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="auth-input-group">
                        <label>Full Name</label>

                        <div className="auth-input">
                            <User size={19} />

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="auth-input-group">
                        <label>Email Address</label>

                        <div className="auth-input">
                            <Mail size={19} />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="auth-input-group">
                        <label>Password</label>

                        <div className="auth-input">
                            <Lock size={19} />

                            <input
                                type="password"
                                name="password"
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="auth-input-group">
                        <label>Confirm Password</label>

                        <div className="auth-input">
                            <Lock size={19} />

                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Re-enter your password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="auth-error">{error}</p>
                    )}

                    <button type="submit" className="auth-submit-btn">
                        Create Account
                    </button>

                </form>

                <p className="auth-switch">
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>

            </div>

        </main>
    );
}

export default Register;
