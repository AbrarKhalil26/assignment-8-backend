import { Router } from "express";
import * as CS from "./collection.service.js";

const collectionRouter = Router();
collectionRouter.post("/books", CS.createBooksCollection);
collectionRouter.post("/authors", CS.createAuthorsCollection);
collectionRouter.post("/logs", CS.createLogsCollection);
collectionRouter.post("/books/index", CS.createIndexBooks);

export default collectionRouter;