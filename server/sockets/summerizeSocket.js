import { InferenceClient } from "@huggingface/inference";

export const summarySocket = (io, socket) => {
  console.log("Client connected:", socket.id);

  socket.on("generate_summary", async (text) => {
    console.log(text);
    try {
      socket.emit("generating_summary");

      const client = new InferenceClient(process.env.HUGGINGSPACE_API_KEY);

      const result = await client.summarization({
        model: "sshleifer/distilbart-cnn-12-6",
        inputs: text,
        provider: "hf-inference",
      });

      socket.emit("summary_ready", {
        success: true,
        summary: result[0].summary_text,
      });
    } catch (error) {
      console.error(error);
      socket.emit("summary_error", {
        success: false,
        message: "Error generating summary. Try again later.",
      });
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
};
