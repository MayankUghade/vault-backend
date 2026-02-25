import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  addContent,
  deleteContent,
  getContent,
} from "../controllers/content.js";

const contentRouter = express.Router();

contentRouter.post("/", authMiddleware, addContent);

contentRouter.get("/", authMiddleware, getContent);

contentRouter.delete("/:contentId", authMiddleware, deleteContent);

export default contentRouter;
