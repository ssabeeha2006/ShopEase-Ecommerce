
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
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

        const result = login(
            formData.email.trim(),
            formData.password
        );

        if (!result.success) {
            setError(result.message);
            return;
        }

        if (result.user.role === "admin") {
            navigate("/admin/dashboard");
        } else {
            navigate("/");
        }
    };

    return (
        <main className="auth-page">

            <div className="auth-card">

                <div className="auth-heading">
                    <div className="auth-icon">
                        <LogIn size={28} />
                    </div>

                    <h1>Welcome Back!</h1>
                    <p>Login to continue shopping with ShopEase.</p>
                </div>

                <form onSubmit={handleSubmit}>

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
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="auth-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="auth-submit-btn"
                    >
                        Login
                    </button>

                </form>

                <p className="auth-switch">
                    Don't have an account?{" "}
                    <Link to="/register">Sign Up</Link>
                </p>

            </div>

        </main>
    );
}

export default Login;
