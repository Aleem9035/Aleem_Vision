import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
  key?: string;
}

const loadingTexts = [
  "Initializing Portfolio...",
  "Loading Machine Learning Models...",
  "Building Neural Networks...",
  "Preparing Computer Vision Pipelines...",
  "Connecting AI Services...",
  "Launching Portfolio..."
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [percentage, setPercentage] = useState(0);
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    // Increment percentage
    const duration = 2500; // 2.5 seconds loading duration
    const intervalTime = 25;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setPercentage((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 300);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    // Swap text every 400ms to cycle through them inside 2.5s
    const textTimer = setInterval(() => {
      setTextIndex((prev) => (prev < loadingTexts.length - 1 ? prev + 1 : prev));
    }, 400);

    return () => {
      clearInterval(timer);
      clearInterval(textTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      id="loading-container"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B1120] text-white select-none px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <div className="w-full max-w-sm flex flex-col items-center">
        {/* Minimal AI logo animation */}
        <motion.div
          id="loading-logo"
          className="relative mb-8 flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] text-white shadow-lg shadow-blue-500/10"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
          transition={{ duration: 1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <Cpu className="w-8 h-8" id="loading-cpu-icon" />
          {/* Subtle surrounding pulse dots */}
          <span className="absolute -inset-1 rounded-2xl border border-cyan-500/30 animate-pulse" />
        </motion.div>

        {/* Loading percentage */}
        <div className="mb-2 text-3xl font-mono font-medium tracking-tight bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          {Math.floor(percentage)}%
        </div>

        {/* Changing Text */}
        <div className="h-6 mb-6 text-sm font-mono tracking-wider text-gray-400 text-center uppercase">
          <AnimatePresence mode="wait">
            <motion.p
              key={textIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              {loadingTexts[textIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Animated Progress Bar Container */}
        <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            id="loading-progress-bar"
            className="h-full bg-gradient-to-r from-[#3B82F6] via-[#06B6D4] to-[#14B8A6]"
            style={{ width: `${percentage}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
