import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const CreatePost = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await api.post("/posts", {
                title,
                content
            });

            console.log(response.data);

            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to create post."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-post-page">

            {/* Navbar */}
            <nav className="dashboard-navbar">
                <div
                    className="dashboard-logo"
                    onClick={() => navigate("/dashboard")}
                >
                    BMS
                </div>

                <div className="dashboard-nav-right">
                    <button
                        className="nav-create-button"
                        onClick={() => navigate("/dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                        className="logout-button"
                        onClick={() => navigate("/login")}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* Main */}
            <main className="create-post-main">

                <div className="create-post-header">
                    <p className="dashboard-label">
                        NEW POST
                    </p>

                    <h1>Create a new post</h1>

                    <p>
                        Share your thoughts and ideas with your
                        audience.
                    </p>
                </div>

                <div className="create-post-card">

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="post-title">
                                Post Title
                            </label>

                            <input
                                id="post-title"
                                type="text"
                                value={title}
                                onChange={(e) =>
                                    setTitle(e.target.value)
                                }
                                placeholder="Enter your post title"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="post-content">
                                Content
                            </label>

                            <textarea
                                id="post-content"
                                value={content}
                                onChange={(e) =>
                                    setContent(e.target.value)
                                }
                                placeholder="Write your post content..."
                                rows="10"
                                required
                            />
                        </div>

                        {error && (
                            <div className="error-message">
                                {error}
                            </div>
                        )}

                        <div className="create-post-actions">

                            <button
                                type="button"
                                className="cancel-button"
                                onClick={() =>
                                    navigate("/dashboard")
                                }
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="main-create-button"
                                disabled={loading}
                            >
                                {loading
                                    ? "Creating..."
                                    : "Create Post"}
                            </button>

                        </div>

                    </form>

                </div>

            </main>

        </div>
    );
};

export default CreatePost;