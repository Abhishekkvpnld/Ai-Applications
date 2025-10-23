import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const aiChat = async (req, res) => {
  const { message } = req.body;
  
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful AI assistant." },
        { role: "user", content: message },
      ],
    });

    res.status(200).json({
      reply: response.choices[0].message.content,
      success: true,
      error: false,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      reply: "Error connecting to AI model",
      success: false,
      error: true,
    });
  }
};
