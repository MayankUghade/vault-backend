import type { Request, Response } from "express";
import { Content, contentTypes, Tag } from "../models/models.js";

export async function addContent(req: Request, res: Response) {
  try {
    const { link, type, title, tags } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Validate type
    if (!contentTypes.includes(type)) {
      return res.status(400).json({
        message: `Invalid type. Must be one of: ${contentTypes.join(", ")}`,
      });
    }

    const userId = req.user.id;

    const tagIds = await Promise.all(
      tags.map(async (tag: string) => {
        const existingTag = await Tag.findOneAndUpdate(
          { title: tag, userId },
          { title: tag, userId },
          { upsert: true, new: true },
        );

        if (!existingTag) {
          throw new Error(`Failed to create tag: ${tag}`);
        }

        return existingTag._id;
      }),
    );

    await Content.create({
      link,
      type,
      title,
      tags: tagIds,
      userId,
    });

    res.status(201).json({ message: "Content added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getContent(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user.id;

    const contents = await Content.find({ userId }).populate("tags", "title");

    if (contents.length === 0) {
      return res.status(404).json({ message: "No contents yet" });
    }

    return res.status(200).json(contents);
  } catch (error: any) {
    return res
      .status(500)
      .json({ message: "Failed to fetch content", error: error.message });
  }
}

export async function deleteContent(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { contentId } = req.params;

    if (!contentId) {
      return res.status(400).json({ message: "Content ID is required" });
    }

    const deleted = await Content.findOneAndDelete({
      _id: contentId,
      userId: req.user.id, // 🔐 ownership check
    });

    if (!deleted) {
      return res
        .status(404)
        .json({ message: "Content not found or not authorized" });
    }

    return res.status(200).json({ message: "Content deleted successfully" });
  } catch (error: any) {
    return res.status(500).json({
      message: "Failed to delete content",
      error: error.message,
    });
  }
}
