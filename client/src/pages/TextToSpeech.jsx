import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { motion } from "framer-motion";
import { Volume2, Loader2, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { BACKEND_API } from "../utils/api"

const socket = io(BACKEND_API);

export default function TextToSpeech() {

    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [audioUrl, setAudioUrl] = useState(null);

    useEffect(() => {
        socket.on("generating_audio", () => setLoading(true));

        socket.on("audio_generated", (data) => {
            setLoading(false);
            if (data.success) {
                console.log(data)
                setAudioUrl(data.audio);
            }
        });

        socket.on("audio_error", (data) => {
            setLoading(false);
            alert(data.error);
        });

        return () => {
            socket.off("generating_audio");
            socket.off("audio_generated");
            socket.off("audio_error");
        };
    }, []);

    const handleSpeak = () => {
        if (text.trim()) socket.emit("generate_speech", text);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 p-6 relative">
            {/* 🏠 Home Button */}
            <Link
                to="/"
                className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-md hover:from-blue-500 hover:to-cyan-500 transition-all duration-300"
            >
                <Home size={18} /> Home
            </Link>

            {/* 💬 Main Card */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg w-full max-w-md"
            >
                <h1 className="text-2xl font-bold text-white mb-4 text-center">
                    🎙️ Text to Speech
                </h1>

                <textarea
                    rows="4"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type your text here..."
                    className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-400 resize-none"
                />

                <button
                    onClick={handleSpeak}
                    disabled={loading}
                    className="mt-4 w-full flex cursor-pointer items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg transition"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" size={18} /> Generating...
                        </>
                    ) : (
                        <>
                            <Volume2 size={18} /> Generate Speech
                        </>
                    )}
                </button>

                {audioUrl && (
                    <motion.audio
                        controls
                        autoPlay
                        className="mt-5 w-full rounded-lg"
                        src={audioUrl}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    />
                )}
            </motion.div>
        </div>
    );
}
