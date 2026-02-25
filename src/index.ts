import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";

import userRouter from "./Routes/users.js";
import contentRouter from "./Routes/content.js";
import shareRouter from "./Routes/share.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use("/api/v1/user", userRouter);
app.use("/api/v1/content", contentRouter);
app.use("/api/v1/share", shareRouter);

async function startServer() {
  if (!process.env.DB_URL) {
    throw new Error("DB_URL is not defined in environment variables");
  }

  await mongoose.connect(process.env.DB_URL);
  console.log("Database connected");

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

startServer();
