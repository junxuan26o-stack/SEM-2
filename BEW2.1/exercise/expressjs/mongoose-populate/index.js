const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/Blog");
const Comment = require("./models/Comments");

const app = express();
const PORT = 3000;

const getAllBlog = async () => {
  const blogPost = await Blog.findById("6b21ef62842a8e7791d6a915").populate(
    "comments", // find back all the data of the comments,if not it just data of blogs,
    //will not replace the blogs id to comments data
  );
  console.log(blogPost);
}; // Get blog populate the Comments

const saveNewBlogError = async () => {
  const newBlogWithError = new Blog({
    title: 123,
  });
  newBlogWithError
    .save()
    .then(() => console.log("Blog post saved!"))
    .catch((e) => console.log(e));
};

findBlogWithError = async () => {
  try {
    const blogWithError = await Blog.findOne({ title: "Non-Existent Article" });
    console.log(blogWithError);
  } catch (err) {
    console.log(err);
  }
};

mongoose
  .connect(
    "mongodb+srv://junxuan26o_db_user:BuHlxKXQAuNg7o4i@b19-junxuan.lttzh1c.mongodb.net/mongoose_population",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      saveNewBlogError()
      getAllBlog();
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })

  .catch((e) => console.log(e));
