import { useState, useRef, useEffect } from "react";
import { Send, Home } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { io } from "socket.io-client";
import { BACKEND_API } from "../utils/api";

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    // Initialize socket connection
    socketRef.current = io(BACKEND_API);

    socketRef.current.on("chat_reply", (data) => {
      const replyText = data.reply?.content || data.reply || "No response received.";
      setMessages((prev) => [...prev, { type: "bot", text: replyText }]);
      setTyping(false);
    });

    socketRef.current.on("typing", () => setTyping(true));
    socketRef.current.on("stop_typing", () => setTyping(false));

    return () => socketRef.current.disconnect();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { type: "user", text: input }]);
    socketRef.current.emit("chat_message", input);
    socketRef.current.emit("stop_typing");
    setInput("");
  };

  const handleKeyPress = (e) => {
    socketRef.current.emit("typing");
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-900 p-6 relative">
      {/* Home Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800 text-white font-medium shadow-md hover:bg-gray-700 transition-all"
      >
        <Home size={18} /> Home
      </Link>

      {/* Chat Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full flex flex-col bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-200 overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-blue-500 to-indigo-500 text-center font-semibold text-white text-lg tracking-wide shadow-sm">
          AI ChatBot
        </div>

        {/* Messages */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-gray-100 min-h-[400px]">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${
                msg.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-2xl max-w-xs break-words ${
                  msg.type === "user"
                    ? "bg-blue-600 text-white rounded-br-none shadow"
                    : "bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm"
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {typing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-500 italic text-sm"
            >
              AI is typing...
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex items-center p-4 bg-white border-t border-gray-200">
          <input
            type="text"
            className="flex-1 px-4 py-3 rounded-full bg-gray-100 border border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder:text-gray-400"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            className="ml-3 bg-blue-600 text-white rounded-full p-3 hover:bg-blue-700 transition-all shadow"
          >
            <Send size={20} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default ChatBot;
