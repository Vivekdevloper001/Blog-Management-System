import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Dashboard = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const fetchPosts = async () => {
        try {
            const response = await api.get("/posts");

            setPosts(response.data.posts);
        } catch (error) {
            console.error(
                error.response?.data?.message ||
                "Failed to fetch posts"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (postId) => {
        try {
            await api.delete(`/posts/${postId}`);

            setPosts(
                posts.filter((post) => post._id !== postId)
            );
        } catch (error) {
            console.error(
                error.response?.data?.message ||
                "Failed to delete post"
            );
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="loading-spinner"></div>
                <p>Loading your posts...</p>
            </div>
        );
    }

    return (
        <div className="dashboard-page">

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
                        onClick={() => navigate("/create-post")}
                    >
                        + Create Post
                    </button>

                    <button
                        className="logout-button"
                        onClick={() => {
                            localStorage.removeItem("accessToken");
                            navigate("/login");
                        }}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="dashboard-main">

                {/* Header */}
                <section className="dashboard-header">
                    <div>
                        <p className="dashboard-label">
                            DASHBOARD
                        </p>

                        <h1>
                            Welcome back 👋
                        </h1>

                        <p className="dashboard-subtitle">
                            Manage and organize your blog posts
                            from one place.
                        </p>
                    </div>

                    <button
                        className="main-create-button"
                        onClick={() => navigate("/create-post")}
                    >
                        + Create New Post
                    </button>
                </section>

                {/* Stats */}
                <section className="dashboard-stats">

                    <div className="stat-card">
                        <div>
                            <p>Total Posts</p>
                            <h2>{posts.length}</h2>
                        </div>

                        <div className="stat-icon">
                            📝
                        </div>
                    </div>

                    <div className="stat-card">
                        <div>
                            <p>Your Posts</p>
                            <h2>{posts.length}</h2>
                        </div>

                        <div className="stat-icon">
                            👤
                        </div>
                    </div>

                    <div className="stat-card">
                        <div>
                            <p>Status</p>
                            <h2>Active</h2>
                        </div>

                        <div className="stat-icon">
                            ✓
                        </div>
                    </div>

                </section>

                {/* Posts Header */}
                <section className="posts-section">

                    <div className="posts-heading">
                        <div>
                            <h2>Your Posts</h2>
                            <p>
                                {posts.length}{" "}
                                {posts.length === 1
                                    ? "post"
                                    : "posts"}{" "}
                                available
                            </p>
                        </div>
                    </div>

                    {/* Empty State */}
                    {posts.length === 0 ? (
                        <div className="empty-posts">
                            <div className="empty-icon">
                                📝
                            </div>

                            <h3>No posts yet</h3>

                            <p>
                                Create your first post and
                                start sharing your ideas.
                            </p>

                            <button
                                onClick={() =>
                                    navigate("/create-post")
                                }
                            >
                                Create Your First Post
                            </button>
                        </div>
                    ) : (

                        /* Posts */
                        <div className="posts-grid">

                            {posts.map((post) => (
                                <article
                                    className="post-card"
                                    key={post._id}
                                >
                                    <div className="post-card-content">

                                        <h3>
                                            {post.title}
                                        </h3>

                                        <p>
                                            {post.content}
                                        </p>

                                        <div className="post-meta">

                                            <div className="author-info">
                                                <div className="author-avatar">
                                                    {post.author?.username
                                                        ?.charAt(0)
                                                        ?.toUpperCase() ||
                                                        "U"}
                                                </div>

                                                <span>
                                                    {post.author
                                                        ?.username ||
                                                        "Unknown User"}
                                                </span>
                                            </div>

                                            <span>
                                                {new Date(
                                                    post.createdAt
                                                ).toLocaleDateString(
                                                    "en-IN",
                                                    {
                                                        day: "numeric",
                                                        month: "short",
                                                        year: "numeric"
                                                    }
                                                )}
                                            </span>

                                        </div>

                                    </div>

                                    <div className="post-actions">

                                        <button
                                            className="edit-button"
                                            onClick={() =>
                                                navigate(
                                                    `/edit-post/${post._id}`
                                                )
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() =>
                                                handleDelete(
                                                    post._id
                                                )
                                            }
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </article>
                            ))}

                        </div>
                    )}

                </section>

            </main>

        </div>
    );
};

export default Dashboard;