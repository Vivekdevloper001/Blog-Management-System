import express from "express";
import { createPost ,getAllPosts ,getPostById ,updatePost ,deletePost } from "../controllers/post.controller.js";
import protectRoute from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/",protectRoute,createPost);

router.get("/",getAllPosts);

router.get("/:id",getPostById);

router.put("/:id" ,protectRoute ,updatePost);

router.delete("/:id",protectRoute ,deletePost)
export default router;