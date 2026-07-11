import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { blogsData } from "../data";
import { BlogItem } from "../types";
import { Calendar, Clock, ArrowRight, X, BookOpen, User } from "lucide-react";

export default function Blog() {
  const [selectedArticle, setSelectedArticle] = useState<BlogItem | null>(null);

  return (
    <section id="blog" className="py-24 bg-[#111827] relative border-y border-slate-800/40">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-start text-left max-w-2xl">
          <span className="text-xs font-mono tracking-widest text-[#06B6D4] uppercase mb-3">
            07 // Engineering Journal
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight mb-6">
            Latest Research & Analysis
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] mb-8" />
          <p className="text-gray-400 leading-relaxed font-sans text-base">
            Writing about complex pipeline designs, model optimization protocols, and emerging AI research topics.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogsData.map((blog, idx) => (
            <motion.div
              key={blog.id}
              id={`blog-card-${blog.id}`}
              className="bg-[#161F2E] border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-full hover:border-[#06B6D4]/30 hover:shadow-lg transition-all duration-300 group"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              {/* Card Meta Content */}
              <div className="p-6 flex flex-col justify-between flex-grow text-left">
                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {blog.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-mono text-[#06B6D4]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="font-sans font-bold text-base sm:text-lg text-white mb-3 group-hover:text-[#06B6D4] transition-colors duration-200">
                    {blog.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs text-gray-400 leading-relaxed font-sans mb-6 line-clamp-3">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Footer metrics */}
                <div className="mt-auto border-t border-slate-800/60 pt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-[10px] font-mono text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {blog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {blog.readTime}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedArticle(blog)}
                    className="flex items-center gap-1.5 text-xs font-semibold font-mono text-[#06B6D4] group-hover:text-cyan-300 transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-screen reading overlay modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            id="blog-modal-backdrop"
            className="fixed inset-0 z-55 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              id="blog-modal-container"
              className="bg-[#161F2E] border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl p-6 sm:p-10 text-left relative flex flex-col"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-gray-400 hover:text-white transition-all cursor-pointer focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {selectedArticle.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-[#06B6D4]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <h3 className="font-sans font-bold text-2xl text-white mb-6 pr-8">
                {selectedArticle.title}
              </h3>

              {/* Author and metadata info */}
              <div className="flex items-center gap-6 text-xs font-mono text-gray-400 border-y border-slate-800/80 py-3 mb-8">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#06B6D4]" />
                  VisionForge (ML Engineer)
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {selectedArticle.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {selectedArticle.readTime}
                </span>
              </div>

              {/* Article Content body */}
              <div className="prose prose-invert max-w-none text-sm text-gray-300 leading-relaxed font-sans flex flex-col gap-4">
                <p>{selectedArticle.content}</p>
                <p>
                  To secure accurate localized telemetry, our pipeline structures were deployed directly inside highly automated FastAPI RESTful modules containerized inside single-node environments. In subsequent iterations, we expect to further minimize visual and text processing times using TensorRT integrations.
                </p>
                <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl my-4">
                  <h4 className="font-sans font-bold text-xs text-[#06B6D4] mb-2 uppercase tracking-wide flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    Key Tech Highlights
                  </h4>
                  <ul className="list-disc list-inside text-xs text-gray-400 leading-relaxed flex flex-col gap-1 pl-1">
                    <li>Dynamic quantization models mapping leaf-lesion coordinates.</li>
                    <li>Highly optimized LangGraph pipelines preserving workflow memory.</li>
                    <li>FP16 tensor calibration reducing latency down to 1.2s.</li>
                  </ul>
                </div>
                <p>
                  Stay tuned for our upcoming release benchmarks as we expand our local precision agriculture workflows to cover satellite coverage models.
                </p>
              </div>

              {/* Modal footer closing trigger */}
              <div className="border-t border-slate-800/60 pt-6 mt-8 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2.5 bg-slate-950 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 rounded-xl text-xs font-medium text-gray-300 hover:text-white transition-all cursor-pointer focus:outline-none"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
