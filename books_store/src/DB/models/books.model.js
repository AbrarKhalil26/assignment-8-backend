import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    require: [true, "This field is required"],
    min: [1, "Title cannot be empty"],
  },
  author: String,
  year: Number,
  genres: [String],
});

const bookModel = mongoose.model("books", bookSchema);

export default bookModel;
