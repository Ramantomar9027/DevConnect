const Post = require("../models/Post");

// Create Post
exports.createPost = async (req, res) => {
  try {
    const { title, content } = req.body;

    // create new post with logged-in user as author
    await Post.create({
      title,
      content,
      author: req.user._id,
    });

    // redirect to dashboard after creation
    res.redirect("/dashboard");

  } catch (error) {
    console.log(error);
    res.status(500).send("Error creating post");
  }
};


// Get All Posts (API use)
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Delete Post
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    // check if post exists
    if (!post) {
      return res.status(404).send("Post not found");
    }

    // check if current user is the owner
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).send("Not authorized");
    }

    // delete post
    await post.deleteOne();

    // redirect to dashboard
    res.redirect("/dashboard");

  } catch (error) {
    res.status(500).send("Error deleting post");
  }
};


// Update Post
exports.updatePost = async (req, res) => {
  try {
    const { title, content } = req.body;

    const post = await Post.findById(req.params.id);

    // check if post exists
    if (!post) {
      return res.status(404).send("Post not found");
    }

    // check ownership
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).send("Not authorized");
    }

    // update values
    post.title = title || post.title;
    post.content = content || post.content;

    await post.save();

    // redirect after update
    res.redirect("/dashboard");

  } catch (error) {
    res.status(500).send("Error updating post");
  }
};