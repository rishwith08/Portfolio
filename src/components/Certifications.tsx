import React, { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ShieldCheck, Cpu, Briefcase, PieChart, Award, Eye, X, Calendar } from "lucide-react"

import softwareEngineeringImg from "../assets/certificates/SoftwareEngeneering.png"
import introToGenAiImg from "../assets/certificates/introductionToGenAi.png"
import promptEngineeringImg from "../assets/certificates/PromptEngneering.png"
import dataAnalyticsImg from "../assets/certificates/DataAnalytics.png"

interface CertType {
  title: string;
  org: string;
  icon: React.ReactNode;
  glow: string;
  image: string;
  date: string;
  description: string;
}

const Certifications = ({ isDarkMode = true }: { isDarkMode?: boolean }) => {
  const [selectedCert, setSelectedCert] = useState<CertType | null>(null)

  const certs: CertType[] = [
    {
      title: "Software Engineering",
      org: "NPTEL",
      icon: <ShieldCheck size={24} className="text-primary" />,
      glow: "shadow-primary/20 hover:shadow-primary/40",
      image: softwareEngineeringImg,
      date: "July-Oct 2025",
      description: "Developed strong fundamentals in software engineering principles, development methodologies, and scalable system design."
    },
    {
      title: "Intro to Gen AI",
      org: "Google Cloud",
      icon: <Cpu size={24} className="text-secondary" />,
      glow: "shadow-secondary/20 hover:shadow-secondary/40",
      image: introToGenAiImg,
      date: "28th July 2025",
      description: "Gained foundational understanding of Generative AI concepts, applications, and modern AI-driven technologies."
    },
    {
      title: "Prompt Engineering",
      org: "Infosys",
      icon: <Briefcase size={24} className="text-blue-400" />,
      glow: "shadow-blue-400/20 hover:shadow-blue-400/40",
      image: promptEngineeringImg,
      date: "3rd Feb 2026",
      description: "Certified in Prompt Engineering with practical knowledge of crafting effective AI prompts and optimizing AI-driven interactions."
    },
    {
      title: "Data Analytics",
      org: "Cisco",
      icon: <PieChart size={24} className="text-emerald-400" />,
      glow: "shadow-emerald-400/20 hover:shadow-emerald-400/40",
      image: dataAnalyticsImg,
      date: "Mar 2026",
      description: "Completed foundational training in data analytics, covering data processing, visualization, and analytical problem-solving techniques."
    }
  ]

  return (
    <section id="certificates" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-[10px] text-primary uppercase tracking-[0.5em] font-black block mb-4">Achievements</span>
          <h2 className={`text-5xl md:text-6xl font-black font-display tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Certifications</h2>
          <Award className="mx-auto mt-6 text-primary/40" size={32} />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]"
        >
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee-custom {
              animation: marquee 20s linear infinite;
            }
            .animate-marquee-custom:hover {
              animation-play-state: paused;
            }
          `}</style>
          <div className="flex w-max animate-marquee-custom">
            {/* First Set */}
            <div className="flex gap-8 pr-8 flex-shrink-0">
              {certs.map((cert) => (
                <div
                  key={cert.title}
                  className={`glass p-8 w-[290px] md:w-[325px] rounded-[2.5rem] flex flex-col items-center justify-between text-center group transition-all duration-500 relative overflow-hidden flex-shrink-0 ${
                    isDarkMode 
                      ? "hover:bg-white/[0.04] shadow-2xl border-white/5" 
                      : "bg-white border border-slate-200/80 shadow-md shadow-slate-100/50 hover:shadow-xl hover:shadow-slate-200/50 hover:bg-slate-50/50"
                  } ${cert.glow}`}
                >
                  <div className="w-full flex flex-col items-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 ${
                      isDarkMode ? 'glass border-white/10' : 'bg-slate-100 border border-slate-200'
                    }`}>
                      {cert.icon}
                    </div>
                    <h3 className={`text-lg font-black font-display mb-2 tracking-tight group-hover:text-primary transition-colors min-h-[3.5rem] flex items-center justify-center ${
                      isDarkMode ? 'text-white' : 'text-slate-800'
                    }`}>
                      {cert.title}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-6">
                      {cert.org}
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCert(cert)}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-full text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                      isDarkMode 
                        ? 'bg-white/5 hover:bg-white/10 border border-white/5 text-white' 
                        : 'bg-slate-100/90 hover:bg-slate-200 border border-slate-200 text-slate-800'
                    }`}
                  >
                    <Eye size={12} className="text-primary" />
                    <span>View Certificate</span>
                  </motion.button>
                </div>
              ))}
            </div>

            {/* Second Set (Duplicate for Infinite Loop) */}
            <div className="flex gap-8 pr-8 flex-shrink-0" aria-hidden="true">
              {certs.map((cert, i) => (
                <div
                  key={`${cert.title}-dup-${i}`}
                  className={`glass p-8 w-[290px] md:w-[325px] rounded-[2.5rem] flex flex-col items-center justify-between text-center group transition-all duration-500 relative overflow-hidden flex-shrink-0 ${
                    isDarkMode 
                      ? "hover:bg-white/[0.04] shadow-2xl border-white/5" 
                      : "bg-white border border-slate-200/80 shadow-md shadow-slate-100/50 hover:shadow-xl hover:shadow-slate-200/50 hover:bg-slate-50/50"
                  } ${cert.glow}`}
                >
                  <div className="w-full flex flex-col items-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 ${
                      isDarkMode ? 'glass border-white/10' : 'bg-slate-100 border border-slate-200'
                    }`}>
                      {cert.icon}
                    </div>
                    <h3 className={`text-lg font-black font-display mb-2 tracking-tight group-hover:text-primary transition-colors min-h-[3.5rem] flex items-center justify-center ${
                      isDarkMode ? 'text-white' : 'text-slate-800'
                    }`}>
                      {cert.title}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-6">
                      {cert.org}
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCert(cert)}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-full text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                      isDarkMode 
                        ? 'bg-white/5 hover:bg-white/10 border border-white/5 text-white' 
                        : 'bg-slate-100/90 hover:bg-slate-200 border border-slate-200 text-slate-800'
                    }`}
                  >
                    <Eye size={12} className="text-primary" />
                    <span>View Certificate</span>
                  </motion.button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Premium Pop-up certificate viewing modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className={`relative w-full max-w-2xl border rounded-2xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl z-10 flex flex-col pointer-events-auto ${
                isDarkMode ? 'bg-zinc-950/95 border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              {/* Certificate content mockup format */}
              <div 
                className={`relative aspect-[16/10] bg-black overflow-hidden border-b group cursor-zoom-out ${
                  isDarkMode ? 'border-white/5' : 'border-slate-100'
                }`}
                onClick={() => setSelectedCert(null)}
              >
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} Certificate`}
                  className="w-full h-full object-contain bg-zinc-950 hover:scale-[1.02] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                
                {/* Close Button on Image Card for high speed actions */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCert(null);
                  }}
                  className="absolute top-4 right-4 w-9 h-9 border border-white/10 bg-black/60 backdrop-blur-md hover:bg-black/80 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer z-10"
                  aria-label="Close Preview"
                >
                  <X size={16} />
                </button>

                {/* Secure, premium badge informing user they can click to close */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 pointer-events-none">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span className="text-[9px] font-black uppercase tracking-wider text-white">Click image to close</span>
                </div>

                {/* Elegant overlay styling bottom mask */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent opacity-60 pointer-events-none" />
              </div>

              {/* Certificate Metadata section */}
              <div className={`p-6 sm:p-8 space-y-6 ${isDarkMode ? 'bg-zinc-950' : 'bg-white'}`}>
                <p className={`text-sm font-semibold leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>
                  {selectedCert.description}
                </p>

                <div className={`pt-2 border-t ${isDarkMode ? 'border-white/5' : 'border-slate-100'}`}>
                  <div className="flex items-center space-x-3 text-gray-400">
                    <Calendar size={14} className="text-primary" />
                    <div>
                      <div className="text-[8px] font-black uppercase tracking-wider text-gray-500">Issued On</div>
                      <div className={`text-xs font-semibold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{selectedCert.date}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-500">Verified by {selectedCert.org}</span>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className={`px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                      isDarkMode 
                        ? 'bg-white/5 hover:bg-white/10 text-white border border-white/5' 
                        : 'bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800'
                    }`}
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Certifications

