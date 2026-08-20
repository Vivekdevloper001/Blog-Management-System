import express from "express";
import { registerUser, loginUser, getProfile, refreshAccessToken, logoutUser} from "../controllers/user.controller.js";
import protectRoute from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile",protectRoute,getProfile);

router.post("/refresh",refreshAccessToken);

router.post("/Logout",logoutUser);


export default router;