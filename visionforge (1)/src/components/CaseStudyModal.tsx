import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle, HelpCircle, Layers, Award } from "lucide-react";
import { projectsData } from "../data";

interface CaseStudyModalProps {
  projectId: string | null;
  onClose: () => void;
}

export default function CaseStudyModal({ projectId, onClose }: CaseStudyModalProps) {
  const project = projectsData.find(p => p.id === projectId);

  if (!project || !project.caseStudyContent) return null;

  const content = project.caseStudyContent;

  return (
    <AnimatePresence>
      <motion.div
        id="case-study-backdrop"
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          id="case-study-modal"
          className="bg-[#161F2E] border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-10 text-left relative"
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
        >
          {/* Close Trigger */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-gray-400 hover:text-white transition-all cursor-pointer focus:outline-none"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="border-b border-slate-800/80 pb-6 mb-8 pr-10">
            <span className="text-[10px] font-mono tracking-widest text-[#06B6D4] uppercase mb-2 block">
              Case Study // Precision Diagnostics & Forecasting
            </span>
            <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.techStack.map(t => (
                <span key={t} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-850 text-[10px] font-mono text-gray-400">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Grid of Sections */}
          <div className="flex flex-col gap-8 text-sm">
            {/* Problem & Solution block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-slate-950/40 rounded-xl border border-slate-900 flex flex-col gap-3">
                <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  The Problem
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                  {content.problem}
                </p>
              </div>

              <div className="p-5 bg-[#0B1120] rounded-xl border border-slate-850 flex flex-col gap-3">
                <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  The Solution
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                  {content.solution}
                </p>
              </div>
            </div>

            {/* Implementation details */}
            <div className="flex flex-col gap-4">
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-blue-400 flex items-center gap-2 border-b border-slate-800/50 pb-2">
                <Layers className="w-4 h-4 text-blue-400" />
                Technical Implementation & Pipelines
              </h4>
              <div className="flex flex-col gap-3 pl-1">
                {content.architectureDetails.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded bg-slate-900 text-[10px] font-mono text-[#06B6D4] flex items-center justify-center border border-slate-800 shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Results achieved */}
            <div className="flex flex-col gap-4">
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#14B8A6] flex items-center gap-2 border-b border-slate-800/50 pb-2">
                <Award className="w-4 h-4 text-[#14B8A6]" />
                Operational Results & Impact Metrics
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-1">
                {content.results.map((res, idx) => (
                  <div key={idx} className="p-4 bg-slate-900/30 border border-slate-900 rounded-xl flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-teal-400 shrink-0 mt-1.5 animate-pulse" />
                    <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
                      {res}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer controls */}
          <div className="border-t border-slate-800/60 pt-6 mt-10 flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-950 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 rounded-xl text-xs font-medium text-gray-300 hover:text-white transition-all cursor-pointer focus:outline-none"
            >
              Close Case Study
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
