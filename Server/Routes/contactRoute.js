import express from "express";
import { sendMessage } from "../Controllers/contactController.js";

const contactRouter = express.Router();

contactRouter.post("/send", sendMessage);

export default contactRouter;
