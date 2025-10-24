import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import { motion } from "framer-motion";
import { Loader2, Home, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { BACKEND_API } from "../utils/api"

const socket = io(BACKEND_API);

export default function Summarizer() {
    
    const [text, setText] = useState("");
    const [summary, setSummary] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        socket.on("generating_summary", () => setLoading(true));

        socket.on("summary_ready", (data) => {
            setLoading(false);
            if (data.success) {
                setSummary(data.summary);
            }
        });

        socket.on("summary_error", (data) => {
            setLoading(false);
            alert(data.message);
        });

        return () => {
            socket.off("generating_summary");
            socket.off("summary_ready");
            socket.off("summary_error");
        };
    }, []);

    const handleSummarize = () => {
        if (text.trim()) {
            socket.emit("generate_summary", text);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-800 p-6">
            {/* Top Navigation */}
            <div className="absolute top-4 left-4">
                <Link
                    to="/"
                    className="flex items-center gap-2 text-white hover:text-indigo-300 transition"
                >
                    <Home size={22} />
                    <span className="font-medium">Home</span>
                </Link>
            </div>

            {/* Main Card */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl w-full max-w-2xl"
            >
                <h1 className="text-2xl font-bold text-white text-center mb-4 flex items-center justify-center gap-2">
                    <FileText /> Text Summarizer
                </h1>

                <textarea
                    rows="6"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste or type your long text here..."
                    className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                />

                <button
                    onClick={handleSummarize}
                    disabled={loading}
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-lg transition"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" size={18} /> Summarizing...
                        </>
                    ) : (
                        "Generate Summary"
                    )}
                </button>

                {/* Summary Output */}
                {summary && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 bg-white/20 p-4 rounded-lg text-white"
                    >
                        <h2 className="text-lg font-semibold mb-2">📝 Summary:</h2>
                        <p className="text-gray-100 whitespace-pre-line leading-relaxed">
                            {summary}
                        </p>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
}
