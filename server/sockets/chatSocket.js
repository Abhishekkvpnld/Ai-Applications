import OpenAI from "openai";



export const chatSocket = (io, socket) => {
  console.log("New client connected:", socket.id);

  socket.on("chat_message", async (msg) => {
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
        messages: [
          {
            role: "system",
            content:
              "You are a helpful AI assistant. Always respond in English.",
          },
          { role: "user", content: msg },
        ],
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
};
