import { motion, AnimatePresence } from "motion/react"
import { Award, Cpu, Code, Sparkles, Terminal, Coins, Star, HelpCircle, Orbit } from "lucide-react"
import React, { useState, useEffect, useRef } from "react"
import profileImg from "../assets/images/profile.png"

const About = ({ isDarkMode = true }: { isDarkMode?: boolean }) => {
  // Fallback image url if local file upload is pending
  const [profileImgSrc, setProfileImgSrc] = useState(profileImg)

  // Interactive Bento Stats Cards metadata
  const cardsData = [
    {
      id: "stat-cgpa",
      title: "B.Tech CGPA",
      value: "8.97 / 10",
      detail: "Computer Science & Engineering",
      icon: <Award size={18} />,
      color: "text-primary",
      glowBg: "rgba(99, 102, 241, 0.15)",
      borderColor: "hover:border-primary/40",
      progress: 91.2
    },
    {
      id: "stat-projects",
      title: "Active Projects",
      value: "3+ Projects",
      detail: "Scalable Full-Stack Engineering",
      icon: <Cpu size={18} />,
      color: "text-secondary",
      glowBg: "rgba(168, 85, 247, 0.15)",
      borderColor: "hover:border-secondary/40",
      progress: 75
    },
    {
      id: "stat-certs",
      title: "Global Credentials",
      value: "4+ Verified",
      detail: "Cloud Security & Advanced Web Development",
      icon: <Star size={18} />,
      color: "text-amber-400",
      glowBg: "rgba(251, 191, 36, 0.12)",
      borderColor: "hover:border-amber-400/40",
      progress: 80
    },

   
    
  ]

  // Micro floating movement for avatar
  const avatarFloating = {
    y: [0, -8, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }

  // Dynamic Cursor-Light Card Hover System
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null)
  const [rotateX, setRotateX] = useState<number>(0)
  const [rotateY, setRotateY] = useState<number>(0)
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    
    const tiltX = (y / (rect.height / 2)) * -6
    const tiltY = (x / (rect.width / 2)) * 6
    setRotateX(tiltX)
    setRotateY(tiltY)

    const glX = ((e.clientX - rect.left) / rect.width) * 100
    const glY = ((e.clientY - rect.top) / rect.height) * 100
    setGlowPos({ x: glX, y: glY })
    setHoveredCardId(id)
  }

  const handleCardMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
    setHoveredCardId(null)
  }

  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      {/* Background Radial Light Flares */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[140px] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-10 w-[450px] h-[450px] bg-secondary/5 rounded-full blur-[145px] pointer-events-none" />

      {/* Grid Pattern Background overlay - theme responsive */}
      <div className={`absolute inset-0 bg-[linear-gradient(to_right,${isDarkMode ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.025)'}_1px,transparent_1px),linear-gradient(to_bottom,${isDarkMode ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.025)'}_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none`} />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`inline-flex items-center space-x-3 px-6 py-2.5 rounded-full border backdrop-blur-md mb-2 ${
              isDarkMode 
                ? "bg-primary/10 border-primary/40 shadow-[0_0_20px_rgba(99,102,241,0.25)]" 
                : "bg-primary/5 border-primary/30 shadow-[0_5px_15px_rgba(99,102,241,0.08)]"
            }`}
          >
            <Sparkles size={14} className="text-primary animate-pulse" />
            <span className={`text-xs sm:text-sm font-black uppercase tracking-[0.3em] ${isDarkMode ? 'text-white' : 'text-slate-800'}`}> ABOUT ME</span>
          </motion.div>
        </div>

        {/* Side-by-Side: Circular Profile Picture & Description */}
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16 justify-center mb-20 max-w-4xl mx-auto">
          
          {/* Circular animated profile picture */}
          <motion.div
            animate={avatarFloating}
            className="relative flex-shrink-0"
          >
            {/* Pulsing Backglow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-secondary opacity-25 blur-xl pointer-events-none scale-110 animate-pulse" />

            {/* Rotating Outer Wireframe Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className={`absolute -inset-3 border border-dashed rounded-full pointer-events-none ${isDarkMode ? 'border-primary/30' : 'border-primary/20'}`}
            />

            {/* Profile Frame with Glowing Halo border */}
            <div className={`relative w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1 bg-gradient-to-tr from-primary via-secondary to-pink-500 group cursor-pointer transition-transform duration-500 hover:scale-105 ${
              isDarkMode ? 'shadow-[0_0_35px_rgba(99,102,241,0.25)]' : 'shadow-lg shadow-slate-200'
            }`}>
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/30 to-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[2px]" />
              <div className={`w-full h-full rounded-full overflow-hidden relative border ${isDarkMode ? 'bg-black border-white/10' : 'bg-white border-slate-200'}`}>
                <img
                  src={profileImgSrc}
                  alt="Rishwith Reddy"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    // Fail gracefully to a high-quality stylized photo model if file is missing at runtime
                    setProfileImgSrc("https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400&h=400")
                  }}
                  className="w-full h-full object-cover object-center grayscale brightness-95 contrast-105 transition-all duration-700 scale-[1.6] group-hover:scale-[1.75] group-hover:grayscale-0"
                />
              </div>
            </div>

            {/* Minimal Node Accents */}
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(168,85,247,0.8)] animate-pulse" />
            <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(99,102,241,0.8)] animate-pulse" />
          </motion.div>

          {/* Description Block */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-mono text-xs text-primary font-black uppercase tracking-[0.3em] mb-4">✦ Who I AM</h3>
            <p className={`text-base md:text-lg leading-relaxed font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
             I’m Vudem Rishwith Reddy, a Computer Science Engineering student at Malla Reddy University with a passion for frontend development, modern UI design, and interactive digital experiences.I focus on building responsive and visually refined web applications with smooth interactions and clean user experiences.I enjoy transforming ideas into modern digital products through creative design, immersive interfaces, and scalable frontend solutions.

            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 justify-center md:justify-start">
              {["React", "UI/UX", "Frontend","Motion Design","Responsive UI",].map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] rounded-full border backdrop-blur-md transition-all duration-300 pointer-events-auto cursor-default ${
                    isDarkMode 
                      ? 'bg-white/[0.02] border-white/5 text-gray-400 hover:text-white hover:border-primary/40' 
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-primary/40 hover:bg-slate-100'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Bento Bento Stats Cards Grid (now spanning wide below the profile & paragraph) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardsData.map((card, i) => {
            const isHovered = hoveredCardId === card.id
            
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                onMouseMove={(e) => handleCardMouseMove(e, card.id)}
                onMouseLeave={handleCardMouseLeave}
                style={{
                  transformStyle: "preserve-3d",
                  transform: isHovered 
                    ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
                    : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
                  transition: isHovered ? "none" : "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)"
                }}
                className={`glass p-5 sm:p-6.5 rounded-2xl relative overflow-hidden group border cursor-pointer flex flex-col justify-between min-h-[175px] ${card.borderColor} transition-colors duration-500 ${
                  isDarkMode 
                    ? "border-white/5" 
                    : "border-slate-200 shadow-md shadow-slate-100/50 hover:shadow-xl hover:shadow-slate-200/50"
                }`}
              >
                {/* Glowing dynamic mouse light vector */}
                {isHovered && (
                  <div 
                    className="absolute inset-0 opacity-100 pointer-events-none transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle 120px at ${glowPos.x}% ${glowPos.y}%, ${isDarkMode ? card.glowBg : 'rgba(99,102,241,0.06)'}, transparent 80%)`
                    }}
                  />
                )}

                {/* Left edge accent line */}
                <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-primary/30 to-transparent scale-y-0 group-hover:scale-y-100 transition-transform duration-700 pointer-events-none" />

                {/* Card Header */}
                <div className="flex items-center justify-between pointer-events-none">
                  <div className={`w-10 h-10 flex items-center justify-center rounded-xl group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all duration-500 ${
                    isDarkMode ? "bg-white/[0.02] border-white/5" : "bg-slate-100/80 border-slate-200"
                  } ${card.color}`}>
                    {card.icon}
                  </div>

                  {/* Small visual node indicator */}
                  <span className={`w-1 h-3 rounded-full group-hover:bg-primary/50 transition-colors duration-500 ${isDarkMode ? 'bg-white/10' : 'bg-slate-300'}`} />
                </div>

                {/* Card Content body */}
                <div className="mt-5 pointer-events-none relative z-10">
                  <div className={`text-[9px] uppercase tracking-widest mb-1.5 font-black ${isDarkMode ? 'text-gray-500' : 'text-slate-400'}`}>{card.title}</div>
                  <div className={`text-xl md:text-2xl font-black font-display mb-2 leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {card.value}
                  </div>
                  <p className={`text-[11px] font-medium leading-relaxed max-w-[95%] ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>
                    {card.detail}
                  </p>
                </div>

                {/* Animated Micro Progress Bar in Footer */}
                <div className={`mt-4.5 w-full h-[3px] rounded-full overflow-hidden relative pointer-events-none ${isDarkMode ? 'bg-white/[0.02]' : 'bg-slate-200'}`}>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${card.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.15 }}
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary rounded-full"
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default About
