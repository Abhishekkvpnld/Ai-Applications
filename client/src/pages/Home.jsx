import { motion } from "framer-motion";
import {
    Brain,
    Image,
    Mic,
    Type,
    Eye,
    Zap,
    QrCode,
    Languages,
    FileText,
    Code,
    PenTool,
    FileCheck
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const services = [
    {
        title: "AI Chat Assistant",
        description: "Converse with an intelligent assistant powered by local or cloud AI models.",
        icon: <Brain size={40} />,
        color: "from-blue-500 to-indigo-500",
        link: "/ai-chat",
    },
    {
        title: "AI Image Generator",
        description: "Generate stunning visuals from text using Stable Diffusion or DALL·E.",
        icon: <Image size={40} />,
        color: "from-pink-500 to-purple-500",
        link: "/image-generator",
    },
    {
        title: "Speech to Text",
        description: "Convert speech into text seamlessly with Whisper AI technology.",
        icon: <Mic size={40} />,
        color: "from-green-400 to-teal-500",
        link: "/speech-to-text",
    },
    {
        title: "Text Summarizer",
        description: "Summarize long documents or articles into key highlights.",
        icon: <Type size={40} />,
        color: "from-yellow-400 to-orange-500",
        link: "/summarizer",
    },
    {
        title: "Vision Detector",
        description: "Recognize objects and scenes using advanced vision models.",
        icon: <Eye size={40} />,
        color: "from-red-400 to-rose-500",
        link: "/vision-detector",
    },
    {
        title: "AI Productivity Tools",
        description: "Smart tools for resume writing, blogs, and daily automation.",
        icon: <Zap size={40} />,
        color: "from-sky-400 to-cyan-500",
        link: "/productivity-tools",
    },
    {
        title: "QR Code Reader",
        description: "Scan and decode QR codes instantly using your device camera.",
        icon: <QrCode size={40} />,
        color: "from-purple-500 to-violet-600",
        link: "/qr-reader",
    },
    {
        title: "AI Code Explainer",
        description: "Paste your code and get clear explanations for each function or logic.",
        icon: <Code size={40} />,
        color: "from-cyan-400 to-teal-500",
        link: "/code-explainer",
    },
    {
        title: "AI Translator",
        description: "Translate text into multiple languages with context-aware accuracy.",
        icon: <Languages size={40} />,
        color: "from-emerald-400 to-lime-500",
        link: "/translator",
    },
    {
        title: "AI Resume Builder",
        description: "Generate professional resumes with bullet points tailored to job roles.",
        icon: <FileText size={40} />,
        color: "from-fuchsia-500 to-pink-500",
        link: "/resume-builder",
    },
    {
        title: "AI Resume Parser",
        description: "Upload a resume and automatically extract contact info, skills, and sections.",
        icon: <FileCheck size={40} />,
        color: "from-emerald-400 to-green-500",
        link: "/resume-parser",
    },
    {
        title: "AI Blog Writer",
        description: "Write blog articles or SEO descriptions with natural-sounding AI content.",
        icon: <PenTool size={40} />,
        color: "from-orange-400 to-amber-500",
        link: "/blog-writer",
    },
];

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#10101a] to-[#0b0b10] text-white px-6 py-16 overflow-hidden">
            {/* Animated Background Lights */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-10 left-10"
                    animate={{ x: [0, 40, -40, 0], y: [0, 30, -30, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl bottom-10 right-10"
                    animate={{ x: [0, -50, 50, 0], y: [0, -40, 40, 0] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            {/* Title */}
            <motion.h1
                className="text-5xl md:text-6xl font-extrabold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                AI Services Hub
            </motion.h1>
            <motion.p
                className="text-center text-gray-400 mb-14 max-w-2xl mx-auto text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
            >
                Discover intelligent tools that enhance creativity, productivity, and automation — all in one place.
            </motion.p>

            {/* Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.07, rotate: 0.5 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        onClick={() => navigate(service.link)}
                        className="relative group overflow-hidden p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] cursor-pointer transition-all duration-500"
                    >
                        <div
                            className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500`}
                        ></div>

                        <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                            <motion.div
                                className="bg-white/10 p-4 rounded-full group-hover:bg-white/20 transition-all duration-300"
                                whileHover={{ rotate: 10 }}
                            >
                                {service.icon}
                            </motion.div>

                            <h3 className="text-xl font-semibold group-hover:text-cyan-400 transition-all duration-300">
                                {service.title}
                            </h3>
                            <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-all duration-300">
                                {service.description}
                            </p>

                            <motion.button
                                whileHover={{
                                    scale: 1.1,
                                    y: -2,
                                    boxShadow: "0px 0px 25px rgba(56, 189, 248, 0.6)",
                                }}
                                whileTap={{ scale: 0.95 }}
                                className="relative cursor-pointer overflow-hidden opacity-0 group-hover:opacity-100 
  mt-6 px-6 py-2.5 text-sm font-semibold tracking-wide rounded-full 
  text-white bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 
  shadow-lg shadow-cyan-500/30 transition-all duration-500 ease-out"
                            >
                                {/* Shimmer Effect */}
                                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent 
  translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out"></span>

                                {/* Button Text */}
                                <span className="relative inline-flex items-center gap-1 z-10">
                                    Try Now <span className="text-lg">→</span>
                                </span>
                            </motion.button>


                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
