import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import dns from 'node:dns/promises';
import userRoutes from "./routes/user.routes.js";
import cookieParser from "cookie-parser";
import postRoutes from "./routes/post.routes.js"
import cors from "cors";

dotenv.config();
dns.setServers([
  '8.8.8.8',
  '1.1.1.1'
]);

const app = express();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/users", userRoutes);

app.use("/api/posts", postRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "BMS API is running"
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server failed to start");
    }
};

startServer();