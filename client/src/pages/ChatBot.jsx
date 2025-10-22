import { useState, useRef, useEffect } from "react";
import { Send, Home } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ChatBot = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        setMessages((prev) => [...prev, { type: "user", text: input }]);

        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                { type: "ai", text: `AI: You said "${input}"` },
            ]);
        }, 500);

        setInput("");
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") handleSend();
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black p-6 space-y-6">
            
            {/* Home Button */}
            <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg hover:from-blue-500 hover:to-cyan-500 transition-all duration-300"
            >
                <Home size={18} />
                Home
            </Link>

            {/* Chat Container */}
            <div className="flex flex-col h-full max-w-md w-full bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-white/10">
                
                {/* Header */}
                <div className="p-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-center font-bold text-xl text-white tracking-wide shadow-md">
                    AI ChatBot
                </div>

                {/* Messages */}
                <div className="flex-1 p-6 overflow-y-auto space-y-4 min-h-52 bg-white/5 backdrop-blur-sm">
                    {messages.map((msg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                        >
                            <div
                                className={`px-4 py-2 rounded-2xl max-w-xs break-words ${
                                    msg.type === "user"
                                        ? "bg-blue-500 text-white rounded-br-none shadow-md"
                                        : "bg-gray-700 text-white rounded-bl-none shadow-sm"
                                }`}
                            >
                                {msg.text}
                            </div>
                        </motion.div>
                    ))}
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
