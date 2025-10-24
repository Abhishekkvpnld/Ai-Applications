import dotenv from "dotenv";
import { InferenceClient } from "@huggingface/inference";

dotenv.config();
const client = new InferenceClient(process.env.HUGGINGSPACE_API_KEY);

export const textToSpeech = async (io, socket) => {
  socket.on("generate_speech", async (text) => {
    try {
      console.log("Received text:", text);
      socket.emit("generating_audio");

      const audioBlob = await client.textToSpeech({
        provider: "fal-ai",
        model: "hexgrad/Kokoro-82M",
        inputs: text,
      });
      const arrayBuffer = await audioBlob.arrayBuffer();
      const base64Audio = Buffer.from(arrayBuffer).toString("base64");

      socket.emit("audio_generated", { audio: base64Audio, success: true });
    } catch (error) {
      console.error("Error generating speech:", error.message);
      socket.emit("audio_error", { error: error.message, success: false });
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
};
