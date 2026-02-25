import mongoose, { Schema } from "mongoose";

/* ===================== USER ===================== */

const userSchema = new Schema(
  {
    userName: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

/* ===================== TAG ===================== */

const tagSchema = new Schema(
  {
    title: {
      type: String,
      unique: true,
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

/* ===================== CONTENT ===================== */

export const contentTypes = ["image", "video", "article", "audio"] as const;

const contentSchema = new Schema(
  {
    link: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: contentTypes,
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    tags: [
      {
        type: Schema.Types.ObjectId,
        ref: "Tag",
      },
    ],

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

/* ===================== LINK ===================== */

const linkSchema = new Schema(
  {
    hash: {
      type: String,
      required: true,
      unique: true,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

/* ===================== MODELS ===================== */

export const User = mongoose.model("User", userSchema);
export const Tag = mongoose.model("Tag", tagSchema);
export const Content = mongoose.model("Content", contentSchema);
export const Link = mongoose.model("Link", linkSchema);

/* ===================== EXPORTS ===================== */
