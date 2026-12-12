import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Printer } from "lucide-react";
import DigitalResume from "./DigitalResume";

interface NavLinkItem {
  name: string;
  targetId: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { name: "Home", targetId: "hero" },
  { name: "About", targetId: "who-i-am" },
  { name: "Education", targetId: "education" },
  { name: "Skills", targetId: "technical-skills" },
  { name: "Experience", targetId: "experience" },
  { name: "Projects", targetId: "featured-projects" },
  { name: "Certifications", targetId: "certifications" },
  { name: "Achievements", targetId: "achievements" },
  { name: "Contact", targetId: "contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setIsScrolled((prev) => {
        const next = scrollY > 20;
        return prev === next ? prev : next;
      });

      const scrollPosition = scrollY + 130;

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 50) {
        setActiveSection((prev) => (prev === "contact" ? prev : "contact"));
        return;
      }

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.targetId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection((prev) => (prev === link.targetId ? prev : link.targetId));
            break;
          }
        }
      }
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateOnScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isResumeOpen) setIsResumeOpen(false);
        else if (isMobileMenuOpen) setIsMobileMenuOpen(false);
      }
    };
    if (isResumeOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    if (isResumeOpen || isMobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isResumeOpen, isMobileMenuOpen]);

  const handlePrint = () => {
    const iframe = document.getElementById("resume-iframe") as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.print();
      } catch (e) {
        window.open("/resume.pdf", "_blank");
      }
    } else {
      window.open("/resume.pdf", "_blank");
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    const element = document.getElementById(targetId);
    if (element) {
      const offset = 92; // Navbar height + top spacing offset
      const elementTop = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementTop - offset);
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      window.scrollTo({
        top: offsetPosition,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    }
  };

  return (
    <>
      <header
        className="fixed top-4 left-0 right-0 w-full z-50 flex justify-center px-4 pointer-events-none"
        id="main-navbar"
      >
      <div 
        className={`w-full max-w-[1400px] pointer-events-auto rounded-2xl border transition-[background-color,border-color,box-shadow,height] duration-300 flex items-center justify-between px-4 lg:px-6 backdrop-blur-md ${
          isScrolled
            ? "bg-white/90 border-[#E5E7EB] shadow-[0_10px_40px_-10px_rgba(17,24,39,0.12)] h-[72px]"
            : "bg-white/80 border-[#E5E7EB]/65 shadow-[0_8px_30px_-5px_rgba(17,24,39,0.03)] h-[80px]"
        }`}
      >
        {/* 1. Left Side: Modern Logo */}
        <a
          href="#hero"
          onClick={(e) => handleScrollTo(e, "hero")}
          className="flex items-center gap-2 cursor-pointer group shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#84CC16]"
          id="navbar-logo"
        >
          <span className="font-display font-extrabold text-xl lg:text-2xl tracking-tight text-[#111827] transition-transform duration-300 group-hover:scale-[1.02] whitespace-nowrap">
            <span className="hidden sm:inline">SAATHWIK R</span>
            <span className="inline sm:hidden">SR</span>
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#A3E635] group-hover:scale-125 transition-transform duration-300 animate-pulse shrink-0 shadow-[0_0_8px_#A3E635]" />
        </a>

        {/* 2. Center: Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center justify-center gap-3 xl:gap-6 flex-1 px-4" id="navbar-desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.targetId;
            return (
              <a
                key={link.targetId}
                href={`#${link.targetId}`}
                onClick={(e) => handleScrollTo(e, link.targetId)}
                className={`relative py-1.5 font-sans font-medium text-[11px] xl:text-[13px] 2xl:text-sm tracking-wide transition-colors duration-300 group whitespace-nowrap rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#84CC16] ${
                  isActive ? "text-[#A3E635] font-semibold" : "text-[#6B7280] hover:text-[#A3E635]"
                }`}
              >
                {link.name}
                {/* Active Indicator with Framer Motion layoutId */}
                {isActive ? (
                  <motion.span
                    layoutId="activeSection"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-[#A3E635] rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : (
                  <span className="absolute bottom-0 left-0 h-0.5 bg-[#A3E635] rounded-full w-0 group-hover:w-full transition-all duration-300" />
                )}
              </a>
            );
          })}
        </nav>

        {/* 3. Right Side Actions */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0" id="navbar-right-actions">
          {/* Resume Button */}
          <button
            onClick={() => setIsResumeOpen(true)}
            className="hidden lg:flex items-center justify-center px-4 py-1.5 xl:py-2 bg-[#111827] hover:bg-[#A3E635] text-white hover:text-[#111827] font-semibold text-xs xl:text-sm rounded-full transition-colors duration-300 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#84CC16]"
          >
            Resume
          </button>

          {/* Mobile Hamburguer Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2.5 text-[#111827] hover:text-[#A3E635] hover:bg-[#F9FAFB] rounded-lg transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#84CC16]"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="navbar-mobile-menu"
            id="navbar-hamburger-btn"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-[88px] left-4 right-4 bg-white/95 border border-[#E5E7EB] rounded-2xl shadow-2xl backdrop-blur-md overflow-hidden lg:hidden pointer-events-auto max-h-[calc(100vh-110px)] overflow-y-auto"
            id="navbar-mobile-menu"
          >
            <div className="px-5 py-4 flex flex-col space-y-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.targetId;
                return (
                  <a
                    key={link.targetId}
                    href={`#${link.targetId}`}
                    onClick={(e) => handleScrollTo(e, link.targetId)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl font-sans font-medium text-sm tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "bg-[#F9FAFB] text-[#A3E635] font-semibold"
                        : "text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#A3E635]"
                    }`}
                  >
                    <span>{link.name}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full bg-[#A3E635] transition-transform duration-200 ${
                        isActive ? "scale-100" : "scale-0"
                      }`}
                    />
                  </a>
                );
              })}

              <div className="pt-2 border-t border-[#E5E7EB]">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsResumeOpen(true);
                  }}
                  className="w-full flex items-center justify-center px-4 py-2.5 bg-[#111827] hover:bg-[#A3E635] text-white hover:text-[#111827] font-semibold text-sm rounded-xl transition-colors duration-300 shadow-sm cursor-pointer"
                >
                  Resume
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

      {/* Resume Viewer Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Background overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
              onClick={() => setIsResumeOpen(false)}
            />
            
            {/* Modal Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-5xl h-[90vh] md:h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] bg-[#F9FAFB]">
                <h3 className="font-display font-bold text-[#111827] text-sm md:text-base tracking-wide">
                  CURRICULUM VITAE • SAATHWIK R
                </h3>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] hover:border-[#A3E635] text-[#111827] text-xs font-semibold rounded-lg shadow-sm transition-colors duration-200"
                  >
                    <Printer className="w-4 h-4 text-[#6B7280]" />
                    <span className="hidden sm:inline">Print / Save PDF</span>
                    <span className="sm:hidden">Print</span>
                  </button>
                  <button 
                    onClick={() => setIsResumeOpen(false)}
                    className="p-2 bg-white border border-[#E5E7EB] hover:border-red-400 text-[#6B7280] hover:text-red-500 rounded-lg shadow-sm transition-colors duration-200"
                    aria-label="Close"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Digital PDF Replacement Viewer */}
              <div className="flex-1 w-full bg-gray-100 overflow-hidden relative rounded-b-2xl">
                <DigitalResume />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
