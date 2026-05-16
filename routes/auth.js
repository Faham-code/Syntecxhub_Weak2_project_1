import express from "express";
import { register, login } from "../controllers/auth.js";
import Middleware from "../Middleware/token_Middleware.js";

const route = express.Router();

route.post("/register",register);
route.post("/login", login);

// Protected Route Example
route.get("/profile", Middleware, (req, res) => {
  res.json({
    message: "Protected Route Accessed",
    user: req.user
  });
});

export default route;