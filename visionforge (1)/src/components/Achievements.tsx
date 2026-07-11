import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { achievementsData } from "../data";
import { Award, Layers, Cpu, Eye } from "lucide-react";

interface CountUpProps {
  end: number;
  suffix: string;
}

function CountUp({ end, suffix }: CountUpProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    const duration = 1500; // 1.5 seconds

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, end]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

const iconMap: { [key: string]: any } = {
  projects: Award,
  models: Layers,
  apis: Cpu,
  cv: Eye
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 bg-[#0B1120] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievementsData.map((ach) => {
            const Icon = iconMap[ach.id] || Award;
            return (
              <div
                key={ach.id}
                id={`achievement-metric-${ach.id}`}
                className="bg-[#161F2E] border border-slate-800 p-8 rounded-2xl flex flex-col items-center text-center hover:border-slate-700/80 transition-colors duration-300"
              >
                {/* Metric Icon */}
                <div className="p-3 bg-slate-900 rounded-xl text-[#06B6D4] mb-4">
                  <Icon className="w-5 h-5" />
                </div>

                {/* Animated counter number */}
                <div className="text-4xl sm:text-5xl font-sans font-extrabold text-white tracking-tight mb-2">
                  <CountUp end={ach.numericVal} suffix={ach.suffix} />
                </div>

                {/* Label */}
                <p className="text-xs font-mono uppercase tracking-wider text-gray-400">
                  {ach.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
