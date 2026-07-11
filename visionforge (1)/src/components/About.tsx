import React from "react";
import { motion } from "motion/react";
import { Brain, Cpu, Database, Eye, MessageSquare, TrendingUp, Cloud, SearchCode } from "lucide-react";

const expertiseList = [
  { name: "Artificial Intelligence", desc: "Orchestrating autonomous logic and workflows.", icon: Brain, color: "text-[#3B82F6]" },
  { name: "Machine Learning", desc: "Fine-tuning regression, classification, and clustering.", icon: Database, color: "text-[#06B6D4]" },
  { name: "Deep Learning", desc: "Multi-layered neural architectures for non-linear data.", icon: Cpu, color: "text-[#14B8A6]" },
  { name: "Computer Vision", desc: "Object detection, YOLOv11 leaf diagnostics, segmentation.", icon: Eye, color: "text-[#22C55E]" },
  { name: "Generative AI & LLMs", desc: "Contextual instruction pipelines and chat agents.", icon: MessageSquare, color: "text-blue-400" },
  { name: "RAG & Vector Search", desc: "Connecting enterprise knowledge bases safely.", icon: SearchCode, color: "text-cyan-400" },
  { name: "FastAPI Development", desc: "Asynchronous, containerized high-throughput APIs.", icon: Cpu, color: "text-teal-400" },
  { name: "Predictive Analytics", desc: "Climatic forecasting and yield estimations.", icon: TrendingUp, color: "text-emerald-400" },
  { name: "Model Deployment & Cloud", desc: "Dockerizing and microservices on AWS/Azure.", icon: Cloud, color: "text-[#3B82F6]" }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0B1120] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-start text-left max-w-2xl">
          <span className="text-xs font-mono tracking-widest text-[#06B6D4] uppercase mb-3">
            01 // About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight mb-6">
            Pioneering Intelligence through Code & Data
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] mb-8" />
          <p className="text-gray-400 leading-relaxed font-sans text-base">
            As an Artificial Intelligence and Machine Learning Engineer, I specialize in bridging academic AI research and actual, high-throughput enterprise systems. My passion lies in constructing end-to-end, robust pipelines that digest visual, time-series, or unstructured textual data, processing them using fine-tuned neural models, and serving the intelligence via low-latency REST APIs.
          </p>
        </div>

        {/* Dynamic dual panel layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Philosophical/Professional Highlights */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-[#161F2E] border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between h-full">
              <h3 className="font-sans font-semibold text-lg text-white mb-3">
                Core Methodology
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-sans">
                Every model trained is worthless unless deployed reliably. I strictly follow an <strong>Inference-First engineering approach</strong>: planning the deployment target, compute budget, and interface structure before training a single parameter. This guarantees code runs seamlessly on AWS, DigitalOcean, or low-cost edge platforms.
              </p>
            </div>

            <div className="bg-[#161F2E] border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between h-full">
              <h3 className="font-sans font-semibold text-lg text-white mb-3">
                Research & Problem Solving
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-sans">
                Navigating complex unstructured datasets with clean, objective exploratory data analysis (EDA). Whether tuning hyperparameters using Bayesian search or designing custom CNN backbones, I approach every challenge with mathematical rigor and clean, modular coding practices.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive specialties list (Bento-inspired grids) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {expertiseList.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    className="p-5 bg-[#161F2E] border border-slate-800/60 rounded-xl hover:border-[#06B6D4]/40 transition-all duration-300 flex flex-col items-start text-left group"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <div className={`p-2.5 bg-slate-900 rounded-lg ${item.color} mb-4 group-hover:scale-110 transition-transform duration-300 shadow`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-sans font-semibold text-sm text-white mb-2">
                      {item.name}
                    </h4>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
