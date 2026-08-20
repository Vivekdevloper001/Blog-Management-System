import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await api.post(
                "/users/register",
                {
                    username,
                    email,
                    password
                }
            );

            console.log(response.data);

            setSuccess("Account created successfully!");

            setUsername("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Registration failed. Please try again."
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
                            Start sharing
                            <br />
                            your ideas.
                        </h1>

                        <p>
                            Create your account and start
                            managing your blog posts with BMS.
                        </p>
                    </div>

                    <div className="info-footer">
                        <span>
                            Blog Management System
                        </span>
                    </div>

                </div>

                {/* Right Section */}
                <div className="auth-form-section">

                    <div className="login-card">

                        <div className="login-header">
                            <h2>Create account</h2>

                            <p>
                                Enter your details to get started.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            {/* Username */}
                            <div className="form-group">
                                <label htmlFor="username">
                                    Username
                                </label>

                                <input
                                    id="username"
                                    type="text"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                    placeholder="Enter your username"
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div className="form-group">
                                <label htmlFor="register-email">
                                    Email
                                </label>

                                <input
                                    id="register-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="form-group">
                                <label htmlFor="register-password">
                                    Password
                                </label>

                                <input
                                    id="register-password"
                                    type="password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    placeholder="Create a password"
                                    required
                                />
                            </div>

                            {/* Confirm Password */}
                            <div className="form-group">
                                <label htmlFor="confirm-password">
                                    Confirm Password
                                </label>

                                <input
                                    id="confirm-password"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
                                    placeholder="Confirm your password"
                                    required
                                />
                            </div>

                            {/* Error */}
                            {error && (
                                <div className="error-message">
                                    {error}
                                </div>
                            )}

                            {/* Success */}
                            {success && (
                                <div className="success-message">
                                    {success}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >
                                {loading
                                    ? "Creating account..."
                                    : "Create Account"}
                            </button>

                        </form>

                        <p className="register-text">
                            Already have an account?

                            <button
                                type="button"
                                className="register-link"
                                onClick={() =>
                                    navigate("/login")
                                }
                            >
                                Login
                            </button>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Register;