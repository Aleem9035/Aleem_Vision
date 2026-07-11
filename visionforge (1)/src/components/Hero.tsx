import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Send, Network } from "lucide-react";

const typingTitles = [
  "Artificial Intelligence Engineer",
  "Machine Learning Engineer",
  "Computer Vision Specialist",
  "YOLO Developer",
  "FastAPI Backend Engineer",
  "LangGraph Developer",
  "LLM Engineer",
  "RAG Systems Engineer",
  "Predictive Analytics Engineer"
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = typingTitles[titleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing text
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(75);

        if (currentText === fullText) {
          // Pause at the end of typing
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting text
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(40);

        if (currentText === "") {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % typingTitles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex, typingSpeed]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#0B1120]"
    >
      {/* Structural Network Grid Vector Background - Handcrafted */}
      <div className="absolute inset-0 z-0 opacity-15">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Handdrawn decorative SVG network paths */}
          <path d="M100 200 L300 150 L500 350 L700 250 L900 450 L1100 300 L1300 500" fill="none" stroke="url(#line-grad)" strokeWidth="1" />
          <path d="M150 450 L400 300 L600 450 L850 200 L1050 400 L1250 150" fill="none" stroke="url(#line-grad2)" strokeWidth="1" strokeDasharray="5,5" />
          
          <defs>
            <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
              <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="line-grad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#14B8A6" stopOpacity="0" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Ambient nodes */}
          <circle cx="300" cy="150" r="3" fill="#3B82F6" className="animate-pulse" />
          <circle cx="500" cy="350" r="4" fill="#06B6D4" />
          <circle cx="700" cy="250" r="3" fill="#14B8A6" className="animate-ping" style={{ animationDuration: "3s" }} />
          <circle cx="900" cy="450" r="4" fill="#3B82F6" />
          <circle cx="1100" cy="300" r="3" fill="#06B6D4" />
          <circle cx="400" cy="300" r="3.5" fill="#14B8A6" />
          <circle cx="850" cy="200" r="3" fill="#3B82F6" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Bio & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Micro pill indicator */}
          <motion.div
            id="hero-badge"
            className="mb-6 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-medium tracking-wider text-[#06B6D4] uppercase flex items-center gap-2"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Open for Strategic AI Partnerships</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            id="hero-name"
            className="text-5xl sm:text-6xl lg:text-7xl font-sans font-bold tracking-tight text-white mb-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Vision<span className="text-[#06B6D4]">Forge</span>
          </motion.h1>

          {/* Typing Title */}
          <div className="h-10 sm:h-12 mb-6">
            <h2 className="text-xl sm:text-2xl font-sans font-semibold text-gray-200 tracking-wide flex items-center">
              <span>{currentText}</span>
              <motion.span
                className="inline-block w-[3px] h-[22px] sm:h-[26px] bg-[#06B6D4] ml-2"
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              />
            </h2>
          </div>

          {/* Description */}
          <motion.p
            id="hero-description"
            className="text-base sm:text-lg text-gray-400 leading-relaxed mb-10 max-w-xl font-sans font-normal"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            I build scalable Artificial Intelligence solutions that transform complex problems into intelligent, production-ready systems using Machine Learning, Computer Vision, Large Language Models, Retrieval-Augmented Generation, and modern AI infrastructure.
          </motion.p>

          {/* CTAs */}
          <motion.div
            id="hero-cta-container"
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <button
              onClick={() => handleScrollTo("projects")}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] hover:from-[#2563EB] hover:to-[#0891B2] text-white text-sm font-medium font-sans rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/10 cursor-pointer flex-1 sm:flex-initial"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScrollTo("contact")}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-gray-200 text-sm font-medium font-sans rounded-xl transition-all duration-300 cursor-pointer flex-1 sm:flex-initial"
            >
              <Send className="w-4 h-4" />
              <span>Let's Connect</span>
            </button>
          </motion.div>
        </div>

        {/* Right column: Interactive Portrait Visual Placeholder */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            id="hero-visual-panel"
            className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl bg-[#161F2E] border border-slate-800 p-8 flex flex-col justify-between overflow-hidden shadow-2xl shadow-black/40 group"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Ambient visual background element (Neural map) */}
            <div className="absolute inset-0 z-0 p-4 opacity-40 group-hover:opacity-60 transition-opacity duration-500">
              <svg className="w-full h-full text-slate-800" viewBox="0 0 100 100">
                {/* Node coordinates */}
                <line x1="20" y1="20" x2="50" y2="50" stroke="currentColor" strokeWidth="0.5" />
                <line x1="80" y1="20" x2="50" y2="50" stroke="currentColor" strokeWidth="0.5" />
                <line x1="20" y1="80" x2="50" y2="50" stroke="currentColor" strokeWidth="0.5" />
                <line x1="80" y1="80" x2="50" y2="50" stroke="currentColor" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="50" y2="15" stroke="currentColor" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="85" y2="50" stroke="currentColor" strokeWidth="0.5" />
                
                <circle cx="20" cy="20" r="3" fill="#3B82F6" />
                <circle cx="80" cy="20" r="3" fill="#06B6D4" />
                <circle cx="20" cy="80" r="3" fill="#14B8A6" />
                <circle cx="80" cy="80" r="3" fill="#22C55E" />
                <circle cx="50" cy="50" r="5" fill="#3B82F6" className="animate-pulse" />
                <circle cx="50" cy="15" r="2.5" fill="#06B6D4" />
                <circle cx="85" cy="50" r="2.5" fill="#14B8A6" />
              </svg>
            </div>

            {/* Structured Card Layout representing AI Model Parameters */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest text-[#06B6D4] uppercase">
                Active Architecture
              </span>
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
              <Network className="w-20 h-20 text-blue-500/80 mb-4 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="font-sans font-semibold text-lg text-white text-center">
                VisionForge AI Core
              </h3>
              <p className="text-xs font-mono text-gray-400 text-center mt-1">
                Weights: Fine-Tuned FP16
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between text-left border-t border-slate-800/80 pt-4">
              <div>
                <p className="text-[10px] font-mono uppercase text-gray-500">inference latency</p>
                <p className="text-sm font-sans font-bold text-white">0.8 ms</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-mono uppercase text-gray-500">model capacity</p>
                <p className="text-sm font-sans font-bold text-white">12.4 B</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
