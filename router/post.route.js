const express = require("express");
const postContlrol = require("../controller/post.controller.js");
const Uploadimage = require("../middleware/uploadimage.js");
const route = express.Router();


route.post("/create/post", Uploadimage.single("img"), postContlrol.createPost);


route.get("/get/posts", postContlrol.getPosts);


route.get("/get/post/:id", postContlrol.getPost);


route.put("/update/post/:id", Uploadimage.single("img"), postContlrol.updatePost);


route.delete("/delete/post/:id", postContlrol.deletePost);

module.exports = route;
