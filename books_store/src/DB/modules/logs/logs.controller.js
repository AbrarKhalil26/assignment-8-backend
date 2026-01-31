import { Router } from "express";
import * as LS from "./logs.service.js";

const logRouter = Router();
logRouter.post("/", LS.insertLogs)

export default logRouter;