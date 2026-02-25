import { User } from "../models/models.js";
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function handleUserSignUp(req: Request, res: Response) {
  try {
    const userName = req.body.userName;
    const password = req.body.password;

    if (!userName || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ userName });
    if (existingUser) {
      return res.status(404).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      userName,
      password: hashedPassword,
    });

    console.log(user);
    return res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function handleUserSignIn(req: Request, res: Response) {
  try {
    const { userName, password } = req.body;

    // Find user
    const user = await User.findOne({ userName });
    if (!user) {
      return res.status(404).json({ message: "Can't find the user" });
    }

    // Compare password
    const checkPassword = await bcrypt.compare(password, user.password);
    if (!checkPassword) {
      return res.status(401).json({ message: "Incorrect password, try again" });
    }

    // Create JWT
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET not defined");
    }

    const token = jwt.sign(
      {
        id: user._id.toString(),
        userName: user.userName,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" },
    );

    return res.json({ token });
  } catch (error: any) {
    return res
      .status(500)
      .json({ message: "Sign in failed", error: error.message });
  }
}
