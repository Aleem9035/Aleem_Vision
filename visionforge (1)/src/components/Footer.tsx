import React from "react";
import { Cpu, ArrowUp, Linkedin } from "lucide-react";

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer id="footer" className="bg-[#0B1120] border-t border-slate-900 py-12 relative">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] text-white">
            <Cpu className="w-4.5 h-4.5" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-bold text-sm text-white">
              VisionForge
            </span>
            <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">
              Artificial Intelligence &copy; {new Date().getFullYear()}
            </span>
          </div>
        </div>

        {/* Middle Side: Coordinates */}
        <div className="flex items-center gap-6 text-xs font-sans text-gray-500">
          <span>Location: Pakistan</span>
          <span>•</span>
          <a href="mailto:aleemmehar422@gmail.com" className="hover:text-white transition-colors">
            aleemmehar422@gmail.com
          </a>
        </div>

        {/* Right Side: Socials & Back to Top */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 mr-2">
            <a
              href="https://www.linkedin.com/in/aleem422"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-gray-500 hover:text-white transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={handleScrollTop}
            className="p-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl text-gray-400 hover:text-white transition-all cursor-pointer focus:outline-none"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
