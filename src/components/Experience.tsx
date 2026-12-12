import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  Calendar, 
  Award, 
  Maximize2, 
  X, 
  ShieldCheck, 
  Sparkles,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  roleTag: string;
  duration: string;
  description: string[];
  highlights: string[];
  certificateImage: string;
  certificateAlt: string;
  modalAlt: string;
  modalTitle: string;
  aspectClass: string;
  imageFitClass: string;
}

const experiences: ExperienceItem[] = [
  {
    id: "tce-data-engineering",
    company: "Technical Career Education Private Limited (TCE)",
    role: "Data Engineering Intern",
    roleTag: "(Data Engineering)",
    duration: "August 10, 2026 – November 30, 2026",
    description: [
      "Successfully completed an internship in Data Engineering at Technical Career Education Private Limited, gaining hands-on experience in real-world Data Engineering projects and applications.",
      "Worked with Python, SQL, and PySpark for data processing and development. Gained practical exposure to AWS cloud services, Docker, Git and GitHub, Apache Airflow, data pipeline development, and workflow automation."
    ],
    highlights: [
      "Python",
      "SQL",
      "PySpark",
      "Data Engineering",
      "Apache Airflow",
      "AWS",
      "Docker",
      "Git & GitHub",
      "Data Pipelines",
      "Data Processing"
    ],
    certificateImage: "/tce_certificate.png",
    certificateAlt: "Technical Career Education Private Limited (TCE) Data Engineering Certificate",
    modalAlt: "Technical Career Education Private Limited (TCE) Certificate of Completion",
    modalTitle: "Technical Career Education Private Limited (TCE) — Data Engineering Internship",
    aspectClass: "aspect-[580/822]",
    imageFitClass: "object-contain"
  },
  {
    id: "future-interns-ml",
    company: "Future Interns",
    role: "Machine Learning Intern",
    roleTag: "(Remote)",
    duration: "June 2026 – July 2026",
    description: [
      "Successfully completed a one-month Machine Learning Internship at Future Interns, gaining practical experience in Artificial Intelligence and Machine Learning. Worked on real-world machine learning tasks, data preprocessing, model development, evaluation, and deployment while following industry best practices."
    ],
    highlights: [
      "Machine Learning",
      "Python",
      "Scikit-learn",
      "Data Preprocessing",
      "Model Training",
      "AI Development",
      "Remote Internship"
    ],
    certificateImage: "/future_interns_certificate.png",
    certificateAlt: "Future Interns Machine Learning Certificate",
    modalAlt: "Future Interns Certificate of Completion",
    modalTitle: "Future Interns — Machine Learning Internship",
    aspectClass: "aspect-[4/3]",
    imageFitClass: "object-cover"
  }
];

export default function Experience() {
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!selectedExperience) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedExperience(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedExperience]);

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (direction: number) => {
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + direction;
      if (nextIndex < 0) nextIndex = experiences.length - 1;
      if (nextIndex >= experiences.length) nextIndex = 0;
      return nextIndex;
    });
  };

  return (
    <section id="experience" className="py-28 bg-[#FFFFFF] border-y border-[#E5E7EB] relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-[15%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[#A3E635]/4 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#84CC16]/4 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#E5E7EB] mb-2 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#A3E635]" />
            <span className="text-[9px] font-semibold font-sans text-[#A3E635] uppercase tracking-widest">
              EXPERIENCE
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight text-[#111827] animate-fade-in">
            Professional Journey
          </h2>
          <div className="h-[1px] w-12 bg-[#A3E635] mx-auto my-4" />
          <p className="text-sm md:text-base text-[#6B7280] font-normal max-w-2xl mx-auto leading-relaxed">
            A summary of my internship experience and practical industry exposure.
          </p>
        </div>

        {/* Horizontal Carousel Container */}
        <div
          className="max-w-6xl mx-auto relative px-0 sm:px-12 outline-none"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") paginate(-1);
            else if (e.key === "ArrowRight") paginate(1);
          }}
        >
          {/* Navigation Arrows Desktop */}
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-[#E5E7EB] text-[#111827] shadow-[0_4px_15px_rgba(17,24,39,0.05)] hover:border-[#A3E635] hover:text-[#84CC16] transition-all duration-300 hover:scale-110 cursor-pointer"
            onClick={() => paginate(-1)}
            aria-label="Previous Experience"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-[#E5E7EB] text-[#111827] shadow-[0_4px_15px_rgba(17,24,39,0.05)] hover:border-[#A3E635] hover:text-[#84CC16] transition-all duration-300 hover:scale-110 cursor-pointer"
            onClick={() => paginate(1)}
            aria-label="Next Experience"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Slider Viewport */}
          <div className="overflow-hidden rounded-3xl pt-2 pb-6">
            <motion.div
              className="flex items-stretch"
              animate={{ x: `-${currentIndex * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) paginate(1);
                else if (swipe > swipeConfidenceThreshold) paginate(-1);
              }}
            >
              {experiences.map((exp) => (
                <div key={exp.id} className="min-w-full px-1 flex">
                  {/* Main Experience Card */}
                  <div className="group w-full bg-white rounded-3xl border border-[#E5E7EB] hover:border-[#A3E635] shadow-[0_4px_25px_rgba(17,24,39,0.015)] hover:shadow-[0_20px_45px_rgba(163,230,53,0.07)] hover:-translate-y-1 transition-[transform,border-color,box-shadow] duration-300 relative overflow-hidden p-6 md:p-8 lg:p-10 cursor-grab active:cursor-grabbing flex-1">
                    {/* Top Accent Gradient Line */}
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#A3E635] to-transparent opacity-80" />

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-stretch h-full">
                      
                      {/* Left Side: Certificate Image */}
                      <div className="md:col-span-5 flex flex-col justify-center">
                        <motion.div
                          whileHover={{ scale: 1.03 }}
                          transition={{ type: "spring", stiffness: 350, damping: 20 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedExperience(exp);
                          }}
                          className="relative w-full rounded-2xl overflow-hidden border border-[#E5E7EB] hover:border-[#A3E635] bg-[#F9FAFB] p-3 cursor-pointer shadow-[0_4px_20px_rgba(17,24,39,0.03)] hover:shadow-[0_15px_35px_rgba(163,230,53,0.14)] transition-[border-color,box-shadow] duration-300 group/cert"
                        >
                          <div className={`relative w-full ${exp.aspectClass} rounded-xl overflow-hidden bg-white border border-[#E5E7EB]/60`}>
                            <img 
                              src={exp.certificateImage} 
                              alt={exp.certificateAlt}
                              loading="lazy"
                              decoding="async"
                              className={`w-full h-full ${exp.imageFitClass} group-hover/cert:scale-105 transition-transform duration-500 ease-out pointer-events-none`}
                            />
                            {/* Interactive hover layer */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/cert:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                              <div className="flex items-center gap-2 px-3.5 py-2 bg-white text-black font-semibold text-xs rounded-full shadow-lg transform translate-y-2 group-hover/cert:translate-y-0 transition-all duration-300">
                                <Maximize2 className="w-3.5 h-3.5 text-[#84CC16]" />
                                <span>View Certificate</span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 px-1 flex items-center justify-between text-[11px] font-mono text-[#6B7280]">
                            <span className="flex items-center gap-1.5 font-bold text-[#111827]">
                              <Award className="w-3.5 h-3.5 text-[#A3E635]" /> Verified Completion
                            </span>
                            <span className="text-[10px] uppercase font-bold tracking-wider text-[#84CC16] bg-white border border-[#E5E7EB] px-2 py-0.5 rounded">
                              Click to enlarge
                            </span>
                          </div>
                        </motion.div>
                      </div>

                      {/* Right Side: Internship Information with Modern Typography */}
                      <div className="md:col-span-7 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          
                          {/* Company and Duration Header */}
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]">
                              <Briefcase className="w-4 h-4 text-[#A3E635] shrink-0" />
                              <span className="text-xs font-bold font-display text-[#111827] tracking-wide">
                                {exp.company}
                              </span>
                            </div>
                            
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-xs font-mono font-semibold text-[#6B7280]">
                              <Calendar className="w-3.5 h-3.5 text-[#A3E635] shrink-0" />
                              {exp.duration}
                            </div>
                          </div>

                          {/* Role Title */}
                          <h3 className="text-2xl md:text-3xl font-display font-extrabold text-[#111827] group-hover:text-[#84CC16] transition-colors leading-tight pt-1">
                            {exp.role}
                            <span className="text-sm md:text-base font-mono font-normal text-[#6B7280] ml-2 tracking-normal inline-block">
                              {exp.roleTag}
                            </span>
                          </h3>

                          {/* Description */}
                          <div className="space-y-3">
                            {exp.description.map((paragraph, pIdx) => (
                              <p key={pIdx} className="text-[#6B7280] text-sm md:text-base leading-relaxed font-normal">
                                {paragraph}
                              </p>
                            ))}
                          </div>

                          {/* Highlights / Chips with Smooth Hover Animations */}
                          <div className="space-y-3 pt-2">
                            <span className="text-[10px] font-mono font-semibold text-[#84CC16] uppercase tracking-wider block">
                              Highlights & Competencies
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {exp.highlights.map((item, index) => (
                                <motion.span
                                  key={index}
                                  whileHover={{ scale: 1.04, y: -2 }}
                                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium font-sans text-[#6B7280] hover:text-[#111827] bg-[#F9FAFB] border border-[#E5E7EB] hover:border-[#A3E635] hover:bg-[#A3E635]/5 transition-[color,border-color,background-color] duration-200 cursor-default"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#A3E635] shrink-0" />
                                  {item}
                                </motion.span>
                              ))}
                            </div>
                          </div>

                        </div>

                        {/* Bottom of the Card */}
                        <div className="border-t border-[#E5E7EB] pt-5 mt-8 flex flex-wrap items-center justify-between gap-3 text-xs">
                          <div className="inline-flex items-center gap-1.5 bg-[#F9FAFB] border border-[#E5E7EB] px-3.5 py-1.5 rounded-full">
                            <span className="text-xs font-mono font-extrabold text-[#111827] tracking-wide">
                              ✔ Internship Completed
                            </span>
                          </div>
                          
                          <span className="text-xs font-mono font-bold text-[#6B7280] tracking-wider flex items-center gap-1.5 bg-[#F9FAFB] border border-[#E5E7EB] px-3.5 py-1.5 rounded-xl">
                            <ShieldCheck className="w-4 h-4 text-[#A3E635] shrink-0" />
                            {exp.company}
                          </span>
                        </div>

                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Pagination Indicators and Mobile Controls */}
          <div className="mt-4 flex items-center justify-between sm:justify-center px-4">
            
            {/* Mobile Previous Arrow */}
            <button
              className="sm:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E5E7EB] text-[#111827] shadow-sm hover:border-[#A3E635] hover:text-[#84CC16] active:scale-95 transition-all cursor-pointer"
              onClick={() => paginate(-1)}
              aria-label="Previous Experience"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-3">
              {experiences.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    index === currentIndex
                      ? "bg-[#A3E635] scale-125 shadow-[0_0_8px_rgba(163,230,53,0.5)] w-4"
                      : "w-2.5 bg-[#E5E7EB] hover:bg-[#D1D5DB]"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Mobile Next Arrow */}
            <button
              className="sm:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E5E7EB] text-[#111827] shadow-sm hover:border-[#A3E635] hover:text-[#84CC16] active:scale-95 transition-all cursor-pointer"
              onClick={() => paginate(1)}
              aria-label="Next Experience"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>

      {/* Lightbox / Modal for Certificate */}
      <AnimatePresence>
        {selectedExperience && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExperience(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E5E7EB] p-3 md:p-5"
            >
              <button
                onClick={() => setSelectedExperience(null)}
                className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors duration-200 shadow-md cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex items-center justify-center p-2">
                <img 
                  src={selectedExperience.certificateImage} 
                  alt={selectedExperience.modalAlt}
                  className="w-full h-auto max-h-[75vh] object-contain rounded-lg shadow-sm"
                />
              </div>
              <div className="mt-4 px-2 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B7280] border-t border-[#E5E7EB]">
                <span className="font-bold text-[#111827]">{selectedExperience.modalTitle}</span>
                <span className="text-[#84CC16] font-semibold">{selectedExperience.duration}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
