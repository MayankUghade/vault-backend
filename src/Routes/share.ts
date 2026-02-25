import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { createShareLink, getSharedContent } from "../controllers/share.js";
const shareRouter = express.Router();

shareRouter.post("/", authMiddleware, createShareLink);

shareRouter.get("/:shareLink", authMiddleware, getSharedContent);

export default shareRouter;
