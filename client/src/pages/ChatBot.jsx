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

        // Listen for AI reply
        socketRef.current.on("chat_reply", (data) => {
            setMessages((prev) => [...prev, { type: "bot", text: data.reply.content }]);
            setTyping(false);
        });

        // Listen for typing indicator from server
        socketRef.current.on("typing", () => setTyping(true));
        socketRef.current.on("stop_typing", () => setTyping(false));

        // Cleanup on unmount
        return () => socketRef.current.disconnect();
    }, []);

    useEffect(() => {
        // Scroll to bottom on new messages or typing
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, typing]);

    const handleSend = () => {
        if (!input.trim()) return;

        // Add user message
        setMessages((prev) => [...prev, { type: "user", text: input }]);

        // Emit user message and stop typing
        socketRef.current.emit("chat_message", input);
        socketRef.current.emit("stop_typing");

        setInput("");
    };

    const handleKeyPress = (e) => {
        socketRef.current.emit("typing");
        if (e.key === "Enter") handleSend();
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6 space-y-6">
            {/* Home Button */}
            <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg hover:from-blue-500 hover:to-cyan-500 transition-all duration-300"
            >
                <Home size={18} /> Home
            </Link>

            {/* Chat Container */}
            <div className="flex flex-col max-h-screen overflow-auto max-w-md w-full bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-white/10">
                {/* Header */}
                <div className="p-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-center font-bold text-xl text-white tracking-wide shadow-md">
                    AI ChatBot
                </div>

                {/* Messages */}
                <div className="flex-1 p-6 overflow-y-auto space-y-4 min-h-[400px] bg-white/5 backdrop-blur-sm rounded-xl">
                    {messages.map((msg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                        >
                            <div
                                className={`px-4 py-2 rounded-2xl max-w-xs break-words ${msg.type === "user"
                                    ? "bg-blue-500 text-white rounded-br-none shadow-md"
                                    : "bg-gray-700 text-white rounded-bl-none shadow-sm"
                                    }`}
                            >
                                {msg.text}
                            </div>
                        </motion.div>
                    ))}

                    {/* Typing Indicator */}
                    {typing && (
                        <div className="text-gray-400 italic">bot is typing...</div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="flex p-4 border-t border-white/20 bg-slate-800">
                    <input
                        type="text"
                        className="flex-1 px-5 py-3 rounded-l-full bg-slate-700 text-white focus:outline-none placeholder:text-gray-300"
                        placeholder="Type your message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(56, 189, 248, 0.6)" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSend}
                        className="bg-cyan-500 cursor-pointer px-5 rounded-r-full flex items-center justify-center hover:bg-blue-500 transition-colors shadow-lg"
                    >
                        <Send size={22} className="text-white" />
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default ChatBot;
