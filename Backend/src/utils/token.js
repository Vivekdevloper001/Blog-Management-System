import jwt from "jsonwebtoken";

const generateAccessToken = (userId) => {
    return jwt.sign(
        {
            userId
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: "10s"
        }
    );
};

const generateRefreshToken = (userId) => {
    return jwt.sign(
        {
            userId
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: "7d"
        }
    );
};

export {
    generateAccessToken,
    generateRefreshToken
};