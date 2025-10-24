import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import { createServer } from "http";
import { Server } from "socket.io";
import aiRoute from "./routes/aiRoute.js";
import OpenAI from "openai";
import { chatSocket } from "./sockets/chatSocket.js";
import { imageGeneratorSocket } from "./sockets/imageGeneratorSocket.js";
import { textToSpeech } from "./sockets/textToSpeechSocket.js";
import { summarySocket } from "./sockets/summerizeSocket.js";

dotenv.config();
const app = express();
const httpServer = createServer(app);

//openAI connect
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

//HUGGING SPACE API
const HUGGINGFACE_API =
  "https://api-inference.huggingface.co/models/facebook/blenderbot-400M-distill";

// --- Socket.io setup ---
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  },
});

// Handle socket connections
io.on("connection", (socket) => {
  //Chat Socket
  chatSocket(io, socket);

  //Generate Image
  imageGeneratorSocket(io, socket);

  //Text-To-Audio
  textToSpeech(io, socket);

  //Summerizer
  summarySocket(io, socket);
});

// --- Middlewares ---
app.use(express.json());
app.use(
  cors({
    origin: [process.env.FRONTEND_URL],
    credentials: true,
  })
);
app.use(morgan("dev"));

// --- REST routes ---
app.use("/api/ai", aiRoute);

// Health check
app.get("/", (req, res) => {
  res.send("Server Running...");
});

// Listen on HTTP server (for both REST & Socket)
const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
