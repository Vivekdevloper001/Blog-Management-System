import Post from "../models/post.model.js";

const createPost = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const post = await Post.create({
            title,
            content,
            author: req.userId
        });

        res.status(201).json({
            message: "Post created successfully",
            post
        });

    } catch (error) {
        console.error("Create post error:", error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

// getAllPost

const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("author", "username email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Posts fetched successfully",
            posts
        });

    } catch (error) {
        console.error("Get posts error:", error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

//getPostById

const getPostById = async (req, res) => {
    try {
        const { id } = req.params;

        const post = await Post.findById(id)
            .populate("author", "username email");

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.status(200).json({
            message: "Post fetched successfully",
            post
        });

    } catch (error) {
        console.error("Get post error:", error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

//updatePost

const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Check post ownership
        if (post.author.toString() !== req.userId.toString()) {
            return res.status(403).json({
                message: "You are not allowed to update this post"
            });
        }

        if (title) {
            post.title = title;
        }

        if (content) {
            post.content = content;
        }

        await post.save();

        res.status(200).json({
            message: "Post updated successfully",
            post
        });

    } catch (error) {
        console.error("Update post error:", error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

//deletePost

const deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Check post ownership
        if (post.author.toString() !== req.userId.toString()) {
            return res.status(403).json({
                message: "You are not allowed to delete this post"
            });
        }

        await Post.findByIdAndDelete(id);

        res.status(200).json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        console.error("Delete post error:", error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};

export { createPost ,getAllPosts ,getPostById ,updatePost ,deletePost };