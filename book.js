const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    isbn: String,
    quantity: Number,
    description: String
});

module.exports = mongoose.model("Book", bookSchema);
