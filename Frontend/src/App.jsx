import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost.jsx";
import Register from "./pages/Register";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-post" element={<CreatePost />}/>
            <Route path="/edit-post/:id" element={<EditPost/>}/>
            <Route path="/register" element={<Register/>}/>
        </Routes>
    );
}

export default App;