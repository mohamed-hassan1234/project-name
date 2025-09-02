const postSchema = require("../model/post.model.js");


const createPost = async (req, res) => {
  try {
    const newdata = new postSchema({
      title: req.body.title,
      description: req.body.description,
      pImage: req.file ? req.file.filename : null,
    });

    const savedata = await newdata.save();
    res.status(201).json(savedata);
  } catch (err) {
    res.status(400).json({ message: "Failed to create post", error: err.message });
  }
};


const getPosts = async (req, res) => {
  try {
    const posts = await postSchema.find();
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch posts", error: err.message });
  }
};


const getPost = async (req, res) => {
  try {
    const post = await postSchema.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.status(200).json(post);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch post", error: err.message });
  }
};


const updatePost = async (req, res) => {
  try {
    const updatedData = {
      title: req.body.title,
      description: req.body.description,
    };

    if (req.file) {
      updatedData.pImage = req.file.filename;
    }

    const post = await postSchema.findByIdAndUpdate(req.params.id, updatedData, {
      new: true,
    });

    if (!post) return res.status(404).json({ message: "Post not found" });
    res.status(200).json(post);
  } catch (err) {
    res.status(500).json({ message: "Failed to update post", error: err.message });
  }
};


const deletePost = async (req, res) => {
  try {
    const post = await postSchema.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete post", error: err.message });
  }
};

module.exports = { createPost, getPosts, getPost, updatePost, deletePost };
