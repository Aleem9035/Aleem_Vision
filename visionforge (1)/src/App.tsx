import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

// Import custom sections
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import FeaturedProject from "./components/FeaturedProject";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Achievements from "./components/Achievements";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AIChatbot from "./components/AIChatbot";
import CaseStudyModal from "./components/CaseStudyModal";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("about");
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null);

  // Track scroll progress and scrollspy active sections
  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculate Scroll Progress Bar
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }

      // 2. Active Section Scrollspy
      const sections = ["hero", "about", "skills", "projects", "experience", "services", "achievements", "blog", "contact"];
      const scrollPosition = window.scrollY + 160; // offset for sticky navbar + breathing room

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#0B1120] text-gray-100 min-h-screen relative font-sans overflow-x-hidden antialiased">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col min-h-screen"
          >
            {/* Scroll Progress Bar */}
            <div className="fixed top-0 left-0 right-0 h-[3px] bg-slate-900 z-[60]">
              <div
                id="scroll-progress-indicator"
                className="h-full bg-gradient-to-r from-[#3B82F6] via-[#06B6D4] to-[#14B8A6] transition-all duration-75"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>

            {/* Navigation Header */}
            <Navbar activeSection={activeSection} />

            {/* Main Sections Directory */}
            <main className="flex-grow">
              <Hero />
              <About />
              <Skills />
              <FeaturedProject onOpenCaseStudy={setActiveCaseStudyId} />
              <Projects onOpenCaseStudy={setActiveCaseStudyId} />
              <Experience />
              <Services />
              <Achievements />
              <Blog />
              <Contact />
            </main>

            {/* Footer section */}
            <Footer />

            {/* Premium Interactive Conversational AI Bot */}
            <AIChatbot />

            {/* Interactive Case Study Drawer Modal */}
            <CaseStudyModal
              projectId={activeCaseStudyId}
              onClose={() => setActiveCaseStudyId(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
