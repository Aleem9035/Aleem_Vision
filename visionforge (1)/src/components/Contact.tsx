import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formError) setFormError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormError("Please fill out all required fields (*).");
      return;
    }

    setIsSubmitting(true);

    // Simulate sending API message
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#0B1120] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-start text-left max-w-2xl">
          <span className="text-xs font-mono tracking-widest text-[#06B6D4] uppercase mb-3">
            08 // Connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight mb-6">
            Initiate Collaboration
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] mb-8" />
          <p className="text-gray-400 leading-relaxed font-sans text-base">
            Let's discuss computer vision integrations, LLM workflows, forecasting architectures, or consulting setups. Use the direct details or send a message below.
          </p>
        </div>

        {/* Contact panel layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Coordinates */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div className="bg-[#161F2E] border border-slate-800 p-8 rounded-2xl flex flex-col gap-8">
              <h3 className="font-sans font-bold text-lg text-white mb-2">
                VisionForge Office
              </h3>

              {/* Direct Info list */}
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl text-[#06B6D4]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase text-gray-500">direct email</p>
                    <a href="mailto:aleemmehar422@gmail.com" className="text-sm font-sans font-semibold text-white hover:text-[#06B6D4] transition-colors mt-0.5 block">
                      aleemmehar422@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl text-[#06B6D4]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase text-gray-500">primary contact</p>
                    <a href="tel:+923250119410" className="text-sm font-sans font-semibold text-white hover:text-[#06B6D4] transition-colors mt-0.5 block">
                      +92 325 0119410
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl text-[#06B6D4]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase text-gray-500">headquarters</p>
                    <p className="text-sm font-sans font-semibold text-white mt-0.5">
                      Pakistan
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels inside Coordinate Box */}
              <div className="border-t border-slate-800/80 pt-6 mt-2 flex flex-col gap-4">
                <p className="text-[10px] font-mono uppercase text-gray-500">Professional Channels</p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.linkedin.com/in/aleem422"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2.5 px-5 py-3.5 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] hover:from-[#2563EB] hover:to-[#0891B2] text-white text-xs font-mono font-semibold rounded-xl transition-all cursor-pointer flex-grow text-center"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>Connect on LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-7 text-left">
            <div className="bg-[#161F2E] border border-slate-800 p-8 rounded-2xl">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {formError && (
                      <div className="p-3.5 bg-red-500/10 border border-red-500/20 text-xs font-sans text-red-400 rounded-xl">
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-mono uppercase text-gray-400">Your Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Aleem Mehar"
                          className="px-4 py-3 bg-slate-950 border border-slate-850 focus:border-[#06B6D4] rounded-xl text-sm text-white focus:outline-none transition-colors"
                          required
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-mono uppercase text-gray-400">Your Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. client@enterprise.com"
                          className="px-4 py-3 bg-slate-950 border border-slate-850 focus:border-[#06B6D4] rounded-xl text-sm text-white focus:outline-none transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono uppercase text-gray-400">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. AI Integration Project"
                        className="px-4 py-3 bg-slate-950 border border-slate-850 focus:border-[#06B6D4] rounded-xl text-sm text-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono uppercase text-gray-400">Message Payload *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Detail your operational challenge or business inquiry..."
                        className="px-4 py-3 bg-slate-950 border border-slate-850 focus:border-[#06B6D4] rounded-xl text-sm text-white focus:outline-none transition-colors resize-none"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-2 flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] hover:from-[#2563EB] hover:to-[#0891B2] text-white font-sans text-sm font-medium rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/10 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Transmit Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center py-12 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                    <h3 className="font-sans font-bold text-xl text-white mb-2">
                      Transmission Confirmed
                    </h3>
                    <p className="text-xs text-gray-400 max-w-sm leading-relaxed font-sans mb-6">
                      Your operational query has been successfully transmitted. VisionForge's representative team will coordinate replies inside 12 hours.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-5 py-2.5 bg-slate-900 border border-slate-800 text-xs font-mono text-gray-400 hover:text-white rounded-xl transition-colors cursor-pointer"
                    >
                      Send New Message
                    </button>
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
