import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import { createServer } from "http";
import { Server } from "socket.io";
import aiRoute from "./routes/aiRoute.js";
import OpenAI from "openai";
import axios from "axios";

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
  console.log("New client connected:", socket.id);

  socket.on("chat_message", async (msg) => {
    console.log("User message:", msg);

    try {
      //   const response = await openai.chat.completions.create({
      //     model: "gpt-4",
      //     messages: [
      //       { role: "system", content: "You are a helpful AI assistant." },
      //       { role: "user", content: msg },
      //     ],
      //   });

      //   const aiReply = response.choices[0].message.content;

      //   const response = await axios.post(
      //     HUGGINGFACE_API,
      //     { inputs: msg },
      //     {
      //       headers: {
      //         Authorization: `Bearer ${process.env.HUGGINGSPACE_API_KEY}`,
      //         "Content-Type": "application/json",
      //       },
      //     }
      //   );

      // --- Send typing status before generating reply ---
      socket.emit("typing");

      const client = new OpenAI({
        baseURL: "https://router.huggingface.co/v1",
        apiKey: process.env.HUGGINGSPACE_API_KEY,
      });
      const chatCompletion = await client.chat.completions.create({
        model: process.env.CHAT_MODEL,
        messages: [{ role: "user", content: msg }],
      });

      // Stop typing after receiving response
      socket.emit("stop_typing");

      // The generated text is usually in response.data[0].generated_text
      const aiReply =
        chatCompletion.choices[0].message || "I couldn't generate a response.";

      // Emit AI response back to the client
      socket.emit("chat_reply", { reply: aiReply, success: true });
    } catch (error) {
      console.error(error.message);
      socket.emit("chat_reply", {
        reply: "Error connecting to AI model",
        success: false,
      });
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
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
