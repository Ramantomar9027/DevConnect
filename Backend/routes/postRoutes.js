const express = require("express");
const router = express.Router();

const protect = require("../middlewares/authMiddleware");

const {
  createPost,
  getAllPosts,
  updatePost,
  deletePost
} = require("../controllers/postController");

// Create (Protected)
router.post("/", protect, createPost);

// Get all
router.get("/", getAllPosts);

// Update (Protected)
router.post("/:id", protect, updatePost); // changed PUT → POST (form support)

// Delete (Protected)
router.post("/delete/:id", protect, deletePost); // form-friendly route

module.exports = router;