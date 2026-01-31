import express from "express";
import checkConnectionDB from "./DB/connectionDB.js";
import bookModel from "./DB/models/books.model.js";
import collectionRouter from "./DB/modules/collections/collection.controller.js";
import bookRouter from "./DB/modules/books/book.controller.js";
import logRouter from "./DB/modules/logs/logs.controller.js";
const app = express();
const port = 3000;

const bootstrap = () => {
  app.use(express.json());
  app.get("/", (req, res) => res.send("Hello World!"));
  checkConnectionDB();
  bookModel;
  app.use('/collection', collectionRouter);
  app.use('/books', bookRouter);
  app.use('/logs', logRouter);

  app.use("{/*demo}", (req, res) =>
    res.status(404).json({ message: `Url ${req.originalUrl} not found` }),
  );
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
};
export default bootstrap;
