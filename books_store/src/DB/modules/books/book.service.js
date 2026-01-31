import bookModel from "../../models/books.model.js";
import logModel from "../../models/logs.model.js";

export const addOneBook = async (req, res) => {
  try {
    const { title, author, year, genres } = req.body;
    const books = new bookModel({ title, author, year, genres });
    await books.save();
    res.status(201).json({ books });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating Books", error: error.message });
  }
};

export const insertManyBook = async (req, res) => {
  try {
    const books = req.body;
    await bookModel.insertMany(books);
    res.status(201).json({ books });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating Books", error: error.message });
  }
};

export const updateByTitle = async (req, res) => {
  try {
    const result = await bookModel.updateOne(
      { title: req.params.title },
      { $set: { year: req.body.year } },
    );
    res.status(200).json({ message: "Book Updated Successfully", result });
  } catch (error) {
    res.status(500).json({
      message: "Error updated Books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const findByTitle = async (req, res) => {
  try {
    // db.books.find({title: 'Brave New World'})
    const result = await bookModel.find({ title: req.query.title });
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Book Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const findByYear = async (req, res) => {
  try {
    // db.books.find({year: {$gte:1990, $lte: 2020}})
    const { from, to } = req.query;
    const result = await bookModel.find({ year: { $gte: from, $lte: to } });
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Book Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const findByGenre = async (req, res) => {
  try {
    // db.books.find({genres: "Science Fiction"})
    const result = await bookModel.find({ genres: req.query.genres });
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Book Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const findBySkip = async (req, res) => {
  try {
    // db.books.aggregate({$skip: 2},{$limit:3}, {$sort: {year: -1}})
    const result = await bookModel.aggregate([
      { $skip: 2 },
      { $limit: 3 },
      { $sort: { year: -1 } },
    ]);
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Books Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const findStringYear = async (req, res) => {
  try {
    // db.books.find({year: {$type: 'int'}})
    const result = await bookModel.find({ year: { $type: "string" } });
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Books Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const findExcludeGenres = async (req, res) => {
  try {
    const result = await bookModel.find({
      genres: { $nin: ["Horrer", "Science", "Fiction"] },
    });
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Books Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const deleteBeforeYear = async (req, res) => {
  try {
    //db.books.deleteMany({year: {$lt: 2000}})
    const result = await bookModel.deleteMany({
      year: { $lt: parseInt(req.query.year) },
    });
    result.deletedCount > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({
          message: `No books found published before ${req.query.year}`,
        });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const filterByYear = async (req, res) => {
  try {
    // db.books.aggregate([{$match: {year: {$gt: 2000}}}, {$sort: {year: -1}}])
    const { gt_year } = req.body;
    const result = await bookModel.aggregate([
      { $match: { year: { $gt: gt_year } } },
      { $sort: { year: -1 } },
    ]);
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Book Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const findByAggregate = async (req, res) => {
  try {
    // db.books.aggregate([{$match: {year: {$gt: 2000}}}, {$project: {_id: 0,title:1, author:1, year: 1}}])
    const { gt_year } = req.body;
    const result = await bookModel.aggregate([
      { $match: { year: { $gt: gt_year } } },
      { $sort: { year: -1 } },
    ]);
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Book Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const findByAggregate3 = async (req, res) => {
  try {
    const result = await bookModel.aggregate([{ $unwind: "$genres" }]);
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Book Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};

export const findByAggregate4 = async (req, res) => {
  try {
    const result = await bookModel.aggregate([
      {
        $lookup: {
          from: "logs",
          localField: "_id",
          foreignField: "_id",
          as: "book_details",
        },
      },
      {
        $match: {
          book_logs: { $ne: [] },
        },
      },
      {
        $group: {
          _id: "$book_logs.action",    // تجميع حسب action
          book_details: {
            $push: {                   // دفع بيانات الكتاب للمجموعة
              title: "$title",
              author: "$author",
              year: "$year"
            }
          }
        }
      },
      {
        $project: {
          _id: 0,
          action: "$_id",             
          book_details: 1
        }
      }
    ]);
    result.length > 0
      ? res.status(200).json({ book: result })
      : res.status(404).json({ message: "Book Not Found" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search for books",
      error: error.message,
      stack: error.stack,
    });
  }
};
