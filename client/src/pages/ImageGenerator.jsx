import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ImagePlus, Loader2, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { io } from "socket.io-client";
import { BACKEND_API } from "../utils/api";

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = io(BACKEND_API);

    socketRef.current.on("image_generated", (data) => {
      setImageUrl(data.imageUrl);
      setLoading(false);
    });

    socketRef.current.on("image_error", (data) => {
      setError(data.message);
      setLoading(false);
    });

    return () => socketRef.current.disconnect();
  }, []);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setImageUrl(null);

    socketRef.current.emit("generate_image", { prompt });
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

      {/* Card */}
      <div className="max-w-lg w-full bg-slate-900 rounded-3xl shadow-2xl border border-white/10 p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          <ImagePlus /> AI Image Generator
        </h1>

        {/* Input Section */}
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Describe your image idea..."
            className="flex-1 px-4 py-3 rounded-xl bg-slate-800 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder:text-gray-400"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            onClick={handleGenerate}
            disabled={loading}
            className="px-5 py-3 bg-cyan-500 text-white rounded-xl font-semibold hover:bg-blue-500 transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Generate"}
          </motion.button>
        </div>

        {/* Error */}
        {error && <p className="text-red-400 text-center">{error}</p>}

        {/* Generated Image */}
        {imageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center mt-6"
          >
            <img
              src={imageUrl}
              alt="Generated"
              className="rounded-xl shadow-lg max-w-full border border-white/20"
            />
            <a
              href={imageUrl}
              download
              className="mt-3 text-cyan-400 hover:underline text-sm"
            >
              Download Image
            </a>
          </motion.div>
        )}

        {/* Loading indicator */}
        {loading && !imageUrl && (
          <div className="flex flex-col items-center justify-center mt-4 text-gray-400">
            <Loader2 className="animate-spin mb-2" />
            <p>AI is generating your image...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGenerator;
