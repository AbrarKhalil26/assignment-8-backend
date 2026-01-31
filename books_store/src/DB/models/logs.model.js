import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  book_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "books",
    required: [true, "Book ID is required"],
  },
  action: {
    type: String,
  },
});

const logModel = mongoose.model("logs", logSchema);

export default logModel;
