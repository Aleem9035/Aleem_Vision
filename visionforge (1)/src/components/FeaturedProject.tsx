import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Cpu, Sliders, Layers, FileText, CheckCircle2 } from "lucide-react";
import { projectsData } from "../data";

interface FeaturedProjectProps {
  onOpenCaseStudy: (projectId: string) => void;
}

export default function FeaturedProject({ onOpenCaseStudy }: FeaturedProjectProps) {
  // Grab the Kisaan Market Assistant
  const project = projectsData.find(p => p.id === "kisaan-market-assistant") || projectsData[0];
  const [activeTab, setActiveTab] = useState<"visual" | "architecture">("visual");

  return (
    <section id="featured-project" className="py-24 bg-[#0B1120] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-start text-left max-w-2xl">
          <span className="text-xs font-mono tracking-widest text-[#06B6D4] uppercase mb-3">
            03 // Featured Masterwork
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight mb-6">
            Intelligent Agriculture Ecosystem
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] mb-8" />
        </div>

        {/* Featured Card Wrapper */}
        <div className="bg-[#161F2E] border border-slate-800 rounded-3xl p-6 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center shadow-2xl shadow-black/30">
          {/* Left Column: Details */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-mono tracking-wider text-blue-400 uppercase mb-4">
              Precision Agriculture (AgriTech)
            </span>
            <h3 className="text-2xl sm:text-3xl font-sans font-bold text-white tracking-tight mb-4">
              {project.title}
            </h3>
            <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Key Features Bullet List */}
            <h4 className="text-xs font-mono tracking-widest text-gray-300 uppercase mb-3">Key Features:</h4>
            <div className="flex flex-col gap-2 mb-8">
              {project.keyFeatures.slice(0, 4).map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs font-sans text-gray-400 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Tech Stack Tags */}
            <h4 className="text-xs font-mono tracking-widest text-gray-300 uppercase mb-3">Tech Stack:</h4>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-[#06B6D4]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] hover:from-[#2563EB] hover:to-[#0891B2] text-white text-xs font-medium font-sans rounded-xl transition-all duration-300 shadow-md shadow-blue-500/10 cursor-pointer flex-1 sm:flex-initial"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Sandbox</span>
              </a>
              {project.links.caseStudy && (
                <button
                  onClick={() => onOpenCaseStudy(project.id)}
                  className="flex items-center justify-center gap-2 px-5 py-3 bg-transparent border border-slate-800 hover:border-gray-500 text-gray-400 hover:text-white text-xs font-medium font-sans rounded-xl transition-all duration-300 cursor-pointer w-full sm:w-auto"
                >
                  <FileText className="w-4 h-4" />
                  <span>Read Case Study</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Visual Showcase Panel */}
          <div className="lg:col-span-6 flex flex-col h-full justify-center">
            {/* Visual Toggle Buttons */}
            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl self-center mb-6 border border-slate-850">
              <button
                onClick={() => setActiveTab("visual")}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-lg transition-all cursor-pointer ${
                  activeTab === "visual"
                    ? "bg-[#161F2E] text-[#06B6D4] font-medium"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>UI Dashboard Screenshot</span>
              </button>
              <button
                onClick={() => setActiveTab("architecture")}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-lg transition-all cursor-pointer ${
                  activeTab === "architecture"
                    ? "bg-[#161F2E] text-[#06B6D4] font-medium"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>System Architecture</span>
              </button>
            </div>

            {/* Display Screen */}
            <div className="relative w-full aspect-video rounded-2xl bg-slate-950 border border-slate-850 overflow-hidden shadow-inner flex items-center justify-center">
              <AnimatePresence mode="wait">
                {activeTab === "visual" ? (
                  <motion.div
                    key="visual"
                    className="absolute inset-0 p-6 flex flex-col justify-between text-left"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Simulated High-Fidelity UI Layout */}
                    <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                        <span className="text-[10px] font-mono text-gray-500 ml-2">Kisaan Dashboard v2.0</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-mono text-emerald-400">
                        GPS Active
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 my-auto">
                      {/* Sub-card 1 */}
                      <div className="p-3.5 bg-[#161F2E] border border-slate-800/80 rounded-xl flex flex-col">
                        <span className="text-[9px] font-mono uppercase text-gray-500">Soil N-P-K Levels</span>
                        <span className="text-sm font-sans font-bold text-white mt-1">65 - 42 - 58</span>
                        <span className="text-[9px] text-emerald-400 font-mono mt-0.5">Optimal Balance</span>
                      </div>
                      {/* Sub-card 2 */}
                      <div className="p-3.5 bg-[#161F2E] border border-slate-800/80 rounded-xl flex flex-col">
                        <span className="text-[9px] font-mono uppercase text-gray-500">Market Price Forecast</span>
                        <span className="text-sm font-sans font-bold text-[#06B6D4] mt-1">$1,240 / Ton</span>
                        <span className="text-[9px] text-emerald-400 font-mono mt-0.5">↑ 8.2% next month</span>
                      </div>
                      {/* Sub-card 3 */}
                      <div className="p-3.5 bg-[#161F2E] border border-slate-800/80 rounded-xl flex flex-col">
                        <span className="text-[9px] font-mono uppercase text-gray-500">Disease Diagnostics</span>
                        <span className="text-sm font-sans font-bold text-red-400 mt-1">Leaf Rust (94%)</span>
                        <span className="text-[9px] text-red-400/80 font-mono mt-0.5">Critical Alert</span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900/60 border border-slate-900 rounded-xl flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-400">Recommendation Agent:</span>
                      <span className="text-[#06B6D4] font-medium">Switch irrigation to drip-feed cycle</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="architecture"
                    className="absolute inset-0 p-6 flex flex-col justify-between text-left font-mono"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Architectural block representation */}
                    <div className="flex items-center justify-between text-[10px] text-gray-500 border-b border-slate-900 pb-3">
                      <span>FLOW_ID: SYSTEM_ARCH_01</span>
                      <span>LANGGRAPH WORKFLOW</span>
                    </div>

                    <div className="grid grid-cols-12 gap-2 my-auto items-center text-[10px]">
                      {/* Stream Input */}
                      <div className="col-span-3 p-2 bg-slate-900 rounded-lg text-center border border-slate-800">
                        <p className="text-[#06B6D4] font-bold">CLIENT INPUT</p>
                        <p className="text-[8px] text-gray-500 mt-0.5">Image / Text / Geo</p>
                      </div>

                      {/* Arrow */}
                      <div className="col-span-1 text-center text-gray-600">→</div>

                      {/* Orchestrator */}
                      <div className="col-span-4 p-2 bg-slate-900 rounded-lg text-center border border-blue-500/30">
                        <p className="text-blue-400 font-bold">ORCHESTRATOR</p>
                        <p className="text-[8px] text-gray-500 mt-0.5">LangGraph Agent</p>
                      </div>

                      {/* Arrow */}
                      <div className="col-span-1 text-center text-gray-600">→</div>

                      {/* Parallel Nodes */}
                      <div className="col-span-3 flex flex-col gap-1">
                        <div className="p-1 bg-[#161F2E] border border-slate-850 rounded text-center text-[8px] text-teal-400">
                          YOLO CV Node
                        </div>
                        <div className="p-1 bg-[#161F2E] border border-slate-850 rounded text-center text-[8px] text-cyan-400">
                          Vector RAG Node
                        </div>
                        <div className="p-1 bg-[#161F2E] border border-slate-850 rounded text-center text-[8px] text-purple-400">
                          Prophet Forecast
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[9px] text-gray-500">
                      <span>Telemetry: WebSockets</span>
                      <span>Latency: ~1.2s roundtrip</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
