const express = require("express");
const app = express();

const path = require("path");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");

const protectView = require("./middlewares/viewAuth");
const protect = require("./middlewares/authMiddleware"); // for API actions

const Post = require("./models/Post");
const { deletePost, updatePost } = require("./controllers/postController");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Static files
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

// Page Routes

// Default Route
app.get("/", (req, res) => {
  res.redirect("/login");
});

// Login Page
app.get("/login", (req, res) => {
  res.render("pages/login");
});

// Register Page
app.get("/register", (req, res) => {
  res.render("pages/register");
});

// Dashboard (Protected)
app.get("/dashboard", protectView, async (req, res) => {
  try {
    const posts = await Post.find().populate("author");

    res.render("pages/dashboard", {
      posts,
      userId: req.user.id
    });
  } catch (err) {
    console.error(err);
    res.send("Error loading dashboard");
  }
});

// Create Post Page
app.get("/create-post", protectView, (req, res) => {
  res.render("pages/createPost");
});

// Edit Post Page
app.get("/edit-post/:id", protectView, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.send("Post not found");
    }

    res.render("pages/editPost", { post });
  } catch (err) {
    res.send("Error loading edit page");
  }
});

// Delete Post (form submit)
app.post("/delete-post/:id", protect, deletePost);

// Update Post (form submit)
app.post("/edit-post/:id", protect, updatePost);

// Logout
app.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
});

module.exports = app;
//http://localhost:3000