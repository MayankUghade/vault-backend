import express from "express";
import { handleUserSignIn, handleUserSignUp } from "../controllers/users.js";
import bcrypt from "bcrypt";

const userRouter = express.Router();

userRouter.post("/signUp", handleUserSignUp);

userRouter.post("/signIn", handleUserSignIn);

export default userRouter;
