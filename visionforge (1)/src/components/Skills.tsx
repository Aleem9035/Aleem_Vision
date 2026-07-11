import React, { useState } from "react";
import { motion } from "motion/react";
import { skillsData } from "../data";
import { ChevronRight, Settings, Code, Layers, Brain, Terminal, BarChart } from "lucide-react";

const categoryIcons: { [key: string]: any } = {
  "Programming": Code,
  "Machine Learning": Layers,
  "Deep Learning & Computer Vision": Brain,
  "Generative AI & LLMs": Settings,
  "Backend & Deployment": Terminal,
  "Data & Time Series": BarChart,
  "Developer Tools": ChevronRight
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...skillsData.map(s => s.category)];

  const filteredSkills = selectedCategory === "All"
    ? skillsData
    : skillsData.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 bg-[#111827] relative border-y border-slate-800/40">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-start text-left max-w-2xl">
          <span className="text-xs font-mono tracking-widest text-[#06B6D4] uppercase mb-3">
            02 // Skills & Toolkit
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight mb-6">
            Rigorous Technical Foundation
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] mb-8" />
          <p className="text-gray-400 leading-relaxed font-sans text-base">
            Expertise built on thousands of hours training architectures, parsing data streams, and building robust interfaces. My skills represent a balance of core software engineering and advanced mathematical statistics.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-slate-800/60 pb-6 w-full overflow-x-auto whitespace-nowrap scrollbar-none">
          {categories.map((cat, i) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-mono tracking-wide rounded-full transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#161F2E] text-[#06B6D4] border border-[#06B6D4]/30"
                  : "bg-slate-900/60 hover:bg-slate-900 text-gray-400 hover:text-white border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Categories Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {filteredSkills.map((categoryGroup, index) => {
            const Icon = categoryIcons[categoryGroup.category] || ChevronRight;
            return (
              <motion.div
                key={categoryGroup.category}
                id={`skills-category-${index}`}
                className="bg-[#161F2E] border border-slate-800/80 rounded-2xl p-6 flex flex-col h-full hover:border-[#06B6D4]/20 transition-all duration-300"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6 border-b border-slate-800/40 pb-4">
                  <div className="p-2 bg-slate-900 rounded-lg text-[#06B6D4]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-sans font-bold text-sm tracking-wide text-white">
                    {categoryGroup.category}
                  </h3>
                </div>

                {/* Skills Progress Grid */}
                <div className="flex flex-col gap-4">
                  {categoryGroup.items.map((skill, sIdx) => (
                    <div key={skill.name} className="flex flex-col">
                      <div className="flex items-center justify-between text-xs font-sans mb-1.5">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className="text-[#06B6D4] font-mono">{skill.level}%</span>
                      </div>
                      
                      {/* Premium elegant progress meter */}
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: sIdx * 0.05, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
