import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, FileText, X, Layers, Cpu, Database, Eye, CheckCircle2 } from "lucide-react";
import { projectsData } from "../data";
import { Project } from "../types";

interface ProjectsProps {
  onOpenCaseStudy: (projectId: string) => void;
}

const categories = [
  { id: "all", label: "All Projects" },
  { id: "agriculture", label: "AgriTech" },
  { id: "cv", label: "Computer Vision" },
  { id: "llm", label: "LLMs & RAG" },
  { id: "forecasting", label: "Forecasting" }
];

export default function Projects({ onOpenCaseStudy }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects = activeFilter === "all"
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter);

  // Return custom abstract icon based on category
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "agriculture":
        return <Database className="w-5 h-5 text-emerald-400" />;
      case "cv":
        return <Eye className="w-5 h-5 text-teal-400" />;
      case "llm":
        return <Cpu className="w-5 h-5 text-cyan-400" />;
      case "forecasting":
        return <Layers className="w-5 h-5 text-blue-400" />;
      default:
        return <Cpu className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#111827] relative border-b border-slate-800/40">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left">
          <div className="max-w-2xl">
            <span className="text-xs font-mono tracking-widest text-[#06B6D4] uppercase mb-3">
              04 // Portfolio Directory
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight mb-6">
              Production-Ready Architectures
            </h2>
            <div className="h-[2px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] mb-4" />
            <p className="text-gray-400 leading-relaxed font-sans text-sm">
              Each portfolio entry is backed by functional code, complete dataset training logs, and production-ready APIs.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-900 overflow-x-auto whitespace-nowrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 text-xs font-sans tracking-wide rounded-xl transition-all cursor-pointer ${
                  activeFilter === cat.id
                    ? "bg-[#161F2E] text-[#06B6D4] font-medium border border-[#06B6D4]/15"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                layout
                id={`project-card-${proj.id}`}
                className="bg-[#161F2E] border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-full hover:border-[#06B6D4]/30 hover:shadow-xl hover:shadow-black/25 transition-all duration-300 group"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                {/* Visual Header / Abstract Screenshot Representation */}
                <div className="h-44 bg-slate-950 p-6 flex flex-col justify-between border-b border-slate-900/60 relative overflow-hidden">
                  {/* Subtle Background Pattern */}
                  <div className="absolute inset-0 z-0 opacity-5 group-hover:scale-105 transition-transform duration-500">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <pattern id={`pattern-${proj.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" fill="#3B82F6" />
                      </pattern>
                      <rect width="100%" height="100%" fill={`url(#pattern-${proj.id})`} />
                    </svg>
                  </div>

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-mono text-gray-400 tracking-wider uppercase">
                      {proj.category}
                    </span>
                    <div className="p-2 bg-slate-900 rounded-lg">
                      {getCategoryIcon(proj.category)}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-sans font-bold text-base text-white group-hover:text-[#06B6D4] transition-colors duration-200">
                      {proj.title}
                    </h3>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="text-left">
                    {/* Description */}
                    <p className="text-xs text-gray-400 leading-relaxed font-sans mb-4 min-h-[50px] line-clamp-3">
                      {proj.description}
                    </p>

                    {/* Architecture description snippet */}
                    <div className="mb-6 p-3 bg-slate-950 rounded-xl border border-slate-900">
                      <p className="text-[10px] font-mono uppercase text-[#06B6D4] mb-1 font-bold">Inference Architecture</p>
                      <p className="text-[10px] font-sans text-gray-400 leading-relaxed line-clamp-2">
                        {proj.architecture}
                      </p>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {proj.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800/80 text-[9px] font-mono text-gray-400"
                        >
                          {tech}
                        </span>
                      ))}
                      {proj.techStack.length > 4 && (
                        <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800/80 text-[9px] font-mono text-gray-500">
                          +{proj.techStack.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="flex items-center gap-3 border-t border-slate-800/40 pt-4 mt-auto">
                    <a
                      href={proj.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 text-gray-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all"
                      title="Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    {proj.links.caseStudy && (
                      <button
                        onClick={() => onOpenCaseStudy(proj.id)}
                        className="ml-auto flex items-center gap-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-750 text-gray-300 hover:text-white text-[10px] font-mono rounded-lg transition-all cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Case Study</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
