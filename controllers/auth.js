import userModel from "../model/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const tokenSecret = process.env.JWT_TOKEN;

export const register = async (req, res) => {
  const { userName, email, password } = req.body;

  try {
    const exitingUser = await userModel.findOne({ userName });
    if (exitingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
      userName,
      email,
      password: hashedPassword
    });
    await newUser.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error creating user" });
  }
};

export const login = async (req, res) => {
  const { userName, password } = req.body;

  try {
    const user = await userModel.findOne({ userName });
    if (!user) {
      return res.status(400).json({ message: "User is not registered. Please register first." });
    }
    const ispasswordInvalid = await bcrypt.compare(password, user.password);
    if (!ispasswordInvalid) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const token = jwt.sign({
      userId: user._id,
      userName: user.userName
    },
      tokenSecret, { expiresIn: "1h" });
    res.status(200).json({ token });
  } catch (error) {
    res.status(500).json({ message: "Error logging in" });
  }
};
