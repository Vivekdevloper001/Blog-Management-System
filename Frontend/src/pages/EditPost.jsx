import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const EditPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [error, setError] = useState("");

    const fetchPost = async () => {
        try {
            const response = await api.get(`/posts/${id}`);

            const post = response.data.post;

            setTitle(post.title);
            setContent(post.content);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load post."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPost();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setUpdating(true);

        try {
            await api.put(`/posts/${id}`, {
                title,
                content
            });

            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update post."
            );
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="loading-spinner"></div>
                <p>Loading post...</p>
            </div>
        );
    }

    return (
        <div className="edit-post-page">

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
            <main className="edit-post-main">

                <div className="edit-post-header">

                    <p className="dashboard-label">
                        EDIT POST
                    </p>

                    <h1>Edit your post</h1>

                    <p>
                        Update your post and save your changes.
                    </p>

                </div>

                <div className="edit-post-card">

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">

                            <label htmlFor="edit-title">
                                Post Title
                            </label>

                            <input
                                id="edit-title"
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

                            <label htmlFor="edit-content">
                                Content
                            </label>

                            <textarea
                                id="edit-content"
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

                        <div className="edit-post-actions">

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
                                disabled={updating}
                            >
                                {updating
                                    ? "Saving..."
                                    : "Save Changes"}
                            </button>

                        </div>

                    </form>

                </div>

            </main>

        </div>
    );
};

export default EditPost;