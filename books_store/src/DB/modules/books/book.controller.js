import { Router } from "express";
import * as BS from "./book.service.js";

const bookRouter = Router();
bookRouter.post("/", BS.addOneBook);
bookRouter.post("/batch", BS.insertManyBook);
bookRouter.patch("/:title", BS.updateByTitle);
bookRouter.get("/title", BS.findByTitle);
bookRouter.get("/year", BS.findByYear);
bookRouter.get("/genre", BS.findByGenre);
bookRouter.get("/skip-limit", BS.findBySkip);
bookRouter.get("/year-integer", BS.findStringYear);
bookRouter.get("/exclude-genres", BS.findExcludeGenres);
bookRouter.delete("/before-year", BS.deleteBeforeYear);

bookRouter.get("/aggregate1", BS.filterByYear);
bookRouter.get("/aggregate2", BS.findByAggregate);
bookRouter.get("/aggregate3", BS.findByAggregate3);
bookRouter.get("/aggregate4", BS.findByAggregate4);

export default bookRouter;