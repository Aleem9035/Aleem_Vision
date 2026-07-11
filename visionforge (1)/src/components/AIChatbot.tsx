import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Cpu, Sparkles, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const [isFirstOpen, setIsFirstOpen] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll messages to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Initial greeting
  useEffect(() => {
    if (isOpen && isFirstOpen) {
      setIsFirstOpen(false);
      setIsTyping(true);
      setTimeout(() => {
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            content: "Hello! I am VisionForge's automated Personal AI Representative. You can ask me questions about VisionForge's machine learning projects, skills, contact details, or experience in deep learning. How can I assist your team today?",
            timestamp: new Date()
          }
        ]);
        setIsTyping(false);
      }, 800);
    }
  }, [isOpen, isFirstOpen]);

  // Alert recruiter after 15 seconds about the active AI Assistant
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setHasNewMessage(true);
      }
    }, 15000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    setHasNewMessage(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      // Map history for API
      const history = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMsg.content,
          history
        })
      });

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: data.text || "I apologize, I received an invalid reply.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Chatbot transmission failed:", error);
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: "Operational connection to VisionForge AI is temporarily offline. Please reach out directly at aleemmehar422@gmail.com.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div id="ai-chatbot-widget" className="fixed bottom-6 right-6 z-50">
      {/* Floating launcher trigger */}
      <div className="relative">
        <motion.button
          onClick={handleToggle}
          className="flex items-center justify-center w-14 h-14 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white rounded-full shadow-lg shadow-blue-500/20 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#06B6D4] z-50"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </motion.button>

        {/* Pulse indicator warning of unread messages */}
        {hasNewMessage && !isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#06B6D4] text-[9px] font-bold text-white items-center justify-center">
              1
            </span>
          </span>
        )}
      </div>

      {/* Main Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbot-panel"
            className="absolute bottom-18 right-0 w-[340px] sm:w-[400px] h-[500px] bg-[#161F2E] border border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-black/60 text-left"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* Header */}
            <div className="p-4 bg-slate-950 border-b border-slate-900 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-blue-500/10 rounded-lg text-[#06B6D4]">
                  <Cpu className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-white">
                    VisionForge Agent
                  </h4>
                  <p className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Autonomous Representative
                  </p>
                </div>
              </div>

              {/* Close Panel Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-gray-400 hover:text-white rounded hover:bg-slate-900 transition-all cursor-pointer focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-800">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col max-w-[85%] ${
                    m.role === "user" ? "self-end items-end" : "self-start items-start"
                  }`}
                >
                  <div
                    className={`p-3.5 rounded-2xl text-xs sm:text-sm font-sans leading-relaxed ${
                      m.role === "user"
                        ? "bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white rounded-tr-none"
                        : "bg-slate-900 border border-slate-850 text-gray-300 rounded-tl-none"
                    }`}
                  >
                    {m.content}
                  </div>
                  <span className="text-[9px] font-mono text-gray-500 mt-1">
                    {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div className="self-start flex flex-col items-start max-w-[85%]">
                  <div className="p-3 bg-slate-900 border border-slate-850 text-gray-400 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#06B6D4] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#06B6D4] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#06B6D4] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts Suggestions */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                <button
                  onClick={() => setInputText("What are your core AI skills?")}
                  className="px-2.5 py-1 text-[10px] font-sans bg-slate-900 hover:bg-slate-850 text-gray-400 hover:text-white border border-slate-850 rounded-lg transition-colors cursor-pointer"
                >
                  "Core AI skills?"
                </button>
                <button
                  onClick={() => setInputText("Tell me about Kisaan Assistant.")}
                  className="px-2.5 py-1 text-[10px] font-sans bg-slate-900 hover:bg-slate-850 text-gray-400 hover:text-white border border-slate-850 rounded-lg transition-colors cursor-pointer"
                >
                  "Featured project?"
                </button>
                <button
                  onClick={() => setInputText("How do I contact you?")}
                  className="px-2.5 py-1 text-[10px] font-sans bg-slate-900 hover:bg-slate-850 text-gray-400 hover:text-white border border-slate-850 rounded-lg transition-colors cursor-pointer"
                >
                  "How to contact?"
                </button>
              </div>
            )}

            {/* Input Footer Form */}
            <form
              onSubmit={handleSendMessage}
              className="p-3 bg-slate-950 border-t border-slate-900 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about AI projects or CV skills..."
                className="flex-grow px-3.5 py-2.5 bg-slate-900 border border-slate-850 focus:border-[#06B6D4] rounded-xl text-xs text-white focus:outline-none transition-colors"
                maxLength={300}
                required
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                className="p-2.5 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] hover:from-[#2563EB] hover:to-[#0891B2] text-white rounded-xl transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center focus:outline-none"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
