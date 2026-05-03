require('dotenv').config();

console.log("DB_URL:", process.env.DB_URL);

const express = require("express");
const app = express();
const cors = require("cors");
const BlogPosts = require("./src/BlogPosts");
const user = require('./model/user');
const post = require('./model/post');
const auth = require('./model/auth');

const jwt = require('jsonwebtoken');

app.use(express.json());
app.use(cors());


const connectDB = require('./model/connectDB.js');
connectDB();


app.get("/api/posts", async (req, res) => {
    try {
        const allPosts = await post.find().sort({ createdAt: -1 });
        res.status(200).json(allPosts);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi lấy bài viết", error: error.message });
    }
});


app.get("/api/posts/:slug", async (req, res) => {
    try {
        const slug = req.params.slug;
        const foundPost = await post.findOne({ slug: slug });

        if (foundPost) {
            res.json(foundPost);
        } else {
            res.status(404).json({ message: "Không tìm thấy bài viết này" });
        }
    } catch (error) {
        res.status(500).json({ message: "Lỗi hệ thống", error: error.message });
    }
});


app.post("/api/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        console.log("Body nhận được:", username, password);
        const member = await user.findOne({ username });

        console.log("Tìm thấy user:", member);
        if (!member) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        if (password !== member.password) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        const token = jwt.sign(
            { id: member._id, username: member.username },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        console.error("Lỗi login:", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

app.post("/api/posts", auth, async (req, res) => {
    try {
        const { slug, title, description } = req.body;
        const newPost = await post.create({
            slug,
            title,
            description
        });

        res.status(201).json({
            message: "Posted successful",
            data: newPost
        });
    } catch (error) {
        res.status(400).json({
            message: "Posted failed",
            error: error.message
        });
    }
});

const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
    console.log(`API Posts: http://localhost:${PORT}/api/posts`);
});