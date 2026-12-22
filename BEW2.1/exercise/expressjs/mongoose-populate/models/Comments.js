const { Schema, model } = require("mongoose")

const CommentsSchema = new Schema({
    user: String,
    content: String,
    votes: Number
})

const Comment = model("Comments", CommentsSchema)

module.exports = Comment