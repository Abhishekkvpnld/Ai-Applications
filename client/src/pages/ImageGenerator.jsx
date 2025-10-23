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

    socketRef.current.on("generated_image", (data) => {
      setImageUrl(data.reply);
      setLoading(false);
    });

    socketRef.current.on("image_error", (data) => {
      setError(data.message || "Failed to generate image.");
      setLoading(false);
    });

    return () => socketRef.current.disconnect();
  }, []);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setImageUrl(null);

    socketRef.current.emit("image_prompt", { prompt });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-900 p-6">
      {/* Home Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800 text-white font-medium shadow-md hover:bg-gray-700 transition-all"
      >
        <Home size={18} /> Home
      </Link>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-200 p-6 space-y-6"
      >
        <h1 className="text-2xl font-bold text-center flex items-center justify-center gap-2 text-gray-800">
          <ImagePlus className="text-blue-600" /> AI Image Generator
        </h1>

        {/* Input Section */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Describe your image idea..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            onClick={handleGenerate}
            disabled={loading}
            className="px-5 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Generate"}
          </motion.button>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-center text-sm font-medium">
            {error}
          </p>
        )}

        {/* Generated Image */}
        {imageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center mt-6"
          >
            <img
              src={imageUrl}
              alt="Generated"
              className="rounded-2xl shadow-md max-w-full border border-gray-200"
            />
            <a
              href={imageUrl}
              download
              className="mt-3 text-blue-600 hover:underline text-sm font-medium"
            >
              Download Image
            </a>
          </motion.div>
        )}

        {/* Loading indicator */}
        {loading && !imageUrl && (
          <div className="flex flex-col items-center justify-center mt-4 text-gray-500">
            <Loader2 className="animate-spin mb-2 text-blue-500" />
            <p>AI is generating your image...</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ImageGenerator;
