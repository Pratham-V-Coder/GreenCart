import express from "express";
import {
  isAuth,
  login,
  logout,
  register,
} from "../Controllers/userController.js";
import authUser from "../Middleware/authUser.js";
 
const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.get("/is-auth", authUser, isAuth); // This isAuth is provide the data when user is logged in
userRouter.post("/logout", authUser, logout); // This isAuth is provide the data when user is logged in

export default userRouter;
