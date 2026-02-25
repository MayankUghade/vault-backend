import type { Request, Response } from "express";
import crypto from "crypto";
import { Content, Link, User } from "../models/models.js";

export async function createShareLink(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user.id;

    const hash = crypto.randomBytes(16).toString("hex");

    await Link.deleteOne({ userId });

    const link = await Link.create({
      hash,
      userId,
    });

    return res.status(201).json({
      shareLink: `/api/v1/share/${link.hash}`,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: "Failed to create share link",
      error: error.message,
    });
  }
}

export async function getSharedContent(req: Request, res: Response) {
  try {
    const { shareLink } = req.params;

    if (!shareLink) {
      return res.status(400).json({ message: "Invalid share link" });
    }

    const link = await Link.findOne({ hash: shareLink });
    if (!link) {
      return res.status(404).json({ message: "Invalid or expired link" });
    }

    const userId = link.userId;
    const user = await User.findById(link.userId).select("userName");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const contents = await Content.find({ userId }).populate("tags", "title"); // only tag titles

    return res.status(200).json({
      owner: user.userName,
      contents,
    });
  } catch (error: any) {
    return res.status(500).json({ message: "Server error" });
  }
}
