**BMS is a full-stack Blog Management System built using the MERN stack. 
Users can register, log in securely, and create, view, edit, and delete their own blog posts.

**Tech Stack**
Frontend  → React.js + Vite + Axios
Backend   → Node.js + Express.js
Database  → MongoDB + Mongoose
Auth      → JWT + bcrypt

**Main Features**
User Registration & Login
Password hashing with bcrypt
JWT Access Token
JWT Refresh Token
Refresh Token stored in HttpOnly Cookie
Automatic Access Token refresh
Protected routes
Post CRUD — Create, Read, Update, Delete
User post ownership
React + Express API integration
MongoDB database

**How to run the project**

The setup is simple. After cloning the project, you only need to create a .env file inside the Backend folder and provide your own configuration values:

PORT=5000


MONGODB_URI=your_mongodb_connection_string


ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=15m


REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=7d

**So the developer needs to provide:**
**
MongoDB URI
      ↓
ACCESS_TOKEN_SECRET
      ↓
REFRESH_TOKEN_SECRET
      ↓
Token expiry values

Then install dependencies and run the backend and frontend.****








