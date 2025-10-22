import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const WorkingOnIt = () => {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white overflow-hidden relative">
            {/* Background Glow */}
            <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full top-20 left-10 animate-pulse"></div>
            <div className="absolute w-[400px] h-[400px] bg-indigo-500/20 blur-[150px] rounded-full bottom-10 right-10 animate-pulse"></div>

            {/* Icon Animation */}
            <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex flex-col items-center space-y-6"
            >
                <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                >
                    <Loader2 className="w-16 h-16 text-cyan-400" />
                </motion.div>

                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-3xl md:text-4xl font-bold text-center"
                >
                    🚧 We're Working on This Feature
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="text-gray-300 text-center max-w-md"
                >
                    Our AI engineers are still building something <span className="text-cyan-400 font-semibold">awesome</span> here.
                    Check back soon for exciting updates!
                </motion.p>

                {/* Animated Button */}
                <motion.button
                    whileHover={{
                        scale: 1.08,
                        boxShadow: "0px 0px 25px rgba(56, 189, 248, 0.6)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate("/")}
                    className="cursor-pointer relative overflow-hidden mt-6 px-6 py-2.5 text-sm font-semibold tracking-wide rounded-full 
            text-white bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 
            shadow-lg shadow-cyan-500/30 transition-all duration-500 ease-out"
                >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent 
            translate-x-[-200%] hover:translate-x-[200%] transition-transform duration-1000 ease-in-out"></span>

                    <span className="relative inline-flex items-center gap-2 z-10">
                        <Sparkles size={16} /> Back to Home
                    </span>
                </motion.button>
            </motion.div>
        </div>
    );
};

export default WorkingOnIt;
