import React from "react";
import { motion } from "motion/react";
import { servicesData } from "../data";
import { Brain, Database, Eye, Cpu, MessageCircle, TrendingUp, Cloud, ShieldAlert } from "lucide-react";

// Icon mapping dictionary
const iconMap: { [key: string]: any } = {
  BrainCircuit: Brain,
  Database: Database,
  Eye: Eye,
  Cpu: Cpu,
  MessageSquareCode: MessageCircle,
  TrendingUp: TrendingUp,
  Cloud: Cloud,
  ShieldAlert: ShieldAlert
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#111827] relative border-y border-slate-800/40">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-start text-left max-w-2xl">
          <span className="text-xs font-mono tracking-widest text-[#06B6D4] uppercase mb-3">
            06 // Service Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight mb-6">
            Intelligent Solutions on Demand
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] mb-8" />
          <p className="text-gray-400 leading-relaxed font-sans text-base">
            I partner with forward-thinking start-ups and enterprise systems to design, benchmark, deploy, and scale intelligent services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((srv, idx) => {
            const IconComponent = iconMap[srv.iconName] || Brain;
            return (
              <motion.div
                key={idx}
                id={`service-card-${idx}`}
                className="bg-[#161F2E] border border-slate-800 p-6 rounded-2xl flex flex-col justify-between h-full hover:border-[#06B6D4]/30 hover:bg-[#1c273a] transition-all duration-300 group"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <div className="text-left">
                  {/* Icon Panel */}
                  <div className="p-3 bg-slate-900 rounded-xl text-[#06B6D4] w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <h3 className="font-sans font-bold text-base text-white mb-3">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                {/* Decorative border accent */}
                <div className="h-[1px] w-0 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] group-hover:w-full transition-all duration-500 mt-6" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
