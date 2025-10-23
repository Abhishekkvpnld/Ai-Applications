import { InferenceClient } from "@huggingface/inference";
import dotenv from "dotenv";
dotenv.config();


export const imageGeneratorSocket = async (io, socket) => {
  console.log("New client connected:", socket.id);

  socket.on("image_prompt", async (prompt) => {
    try {
      const client = new InferenceClient(process.env.HUGGINGSPACE_API_KEY);

      const imageBlob = await client.textToImage({ 
        provider: "nebius",
        model: "black-forest-labs/FLUX.1-dev",
        inputs: prompt.prompt,
        parameters: { num_inference_steps: 5 },
      });

      // Convert Blob to Base64 for sending
      const arrayBuffer = await imageBlob.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const base64Image = `data:image/png;base64,${buffer.toString("base64")}`;

      // Emit AI response back to the client
      socket.emit("generated_image", { reply: base64Image, success: true });
    } catch (error) {
      console.error(error.message);
      socket.emit("image_error", {
        reply: "Error connecting to AI model",
        success: false,
      });
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
};
