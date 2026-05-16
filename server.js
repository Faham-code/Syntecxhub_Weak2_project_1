import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoute from "./routes/auth.js";
dotenv.config();

const app = express();
app.use(express.json());

app.use("/", authRoute);

app.get("/", (req, res) => {
  res.send("Hello World");
});

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to MongoDB ${process.env.MONGO_URI}`);
    app.listen(8000, () => {
      console.log("Server is running on port 8000");
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}

start();