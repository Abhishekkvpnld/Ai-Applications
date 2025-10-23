import express from "express";
import { aiChat } from "../controller/chat.js";

const router = express.Router();

//Chat bot
router.post("/api/chat", aiChat);

export default router;
 