import React from "react";
import { motion } from "motion/react";
import { experienceData } from "../data";
import { Briefcase, Calendar, MapPin, CheckCircle } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#0B1120] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-start text-left max-w-2xl">
          <span className="text-xs font-mono tracking-widest text-[#06B6D4] uppercase mb-3">
            05 // Experience Timeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight mb-6">
            Engineering Proven Systems
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] mb-8" />
          <p className="text-gray-400 leading-relaxed font-sans text-base">
            Detailed breakdown of production integrations, dataset optimizations, and model tuning milestones.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-12 pl-6 md:pl-10 flex flex-col gap-12 text-left">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              id={`experience-item-${idx}`}
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {/* Timeline dot icon container */}
              <div className="absolute -left-[35px] md:-left-[51px] top-0.5 flex items-center justify-center w-6 h-6 md:w-8 md:h-8 rounded-full bg-slate-900 border-2 border-[#06B6D4] text-[#06B6D4] shadow shadow-cyan-500/10 z-10">
                <Briefcase className="w-3 h-3 md:w-4 md:h-4" />
              </div>

              {/* Box Details */}
              <div className="bg-[#161F2E] border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-slate-700 transition-colors duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="font-sans font-bold text-lg sm:text-xl text-white">
                      {exp.role}
                    </h3>
                    <p className="font-sans text-sm text-[#06B6D4] mt-1 font-medium">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs font-mono text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.duration}
                    </span>
                    <span className="hidden sm:inline text-gray-700">•</span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      Pakistan (Remote / Global Consult)
                    </span>
                  </div>
                </div>

                {/* Bullets mapping */}
                <div className="flex flex-col gap-3.5 mb-6">
                  {exp.description.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-blue-500/60 shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tech integrated tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/50">
                  <span className="text-[10px] font-mono uppercase text-gray-500 self-center mr-2">Technologies Deployed:</span>
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-[10px] font-mono text-gray-400 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
