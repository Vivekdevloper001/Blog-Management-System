import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await api.post(
                "/users/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "accessToken",
                response.data.accessToken
            );

            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-container">

                {/* Left Section */}
                <div className="auth-info">
                    <div className="brand">
                        BMS
                    </div>

                    <div className="info-content">
                        <h1>
                            Manage your ideas.
                            <br />
                            Share your stories.
                        </h1>

                        <p>
                            A simple and powerful blog management
                            system to create, manage and organize
                            your posts.
                        </p>
                    </div>

                    <div className="info-footer">
                        <span>Blog Management System</span>
                    </div>
                </div>

                {/* Right Section */}
                <div className="auth-form-section">

                    <div className="login-card">

                        <div className="login-header">
                            <h2>Welcome back</h2>

                            <p>
                                Login to continue to your dashboard.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">
                                <label htmlFor="email">
                                    Email
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">
                                    Password
                                </label>

                                <input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>

                            {error && (
                                <div className="error-message">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >
                                {loading
                                    ? "Logging in..."
                                    : "Login"}
                            </button>

                        </form>

                        <p className="register-text">
                            Don't have an account?
                            <button
                                type="button"
                                className="register-link"
                                onClick={() =>
                                    navigate("/register")
                                }
                            >
                                Create account
                            </button>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Login;