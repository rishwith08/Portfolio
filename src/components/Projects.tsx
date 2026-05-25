import React, { useState, useEffect } from "react"
import { motion } from "motion/react"
import { ShoppingCart, Users, Hexagon, Github, ExternalLink } from "lucide-react"

import smartcomm1 from "../assets/images/Smartcomm1.png"
import smartcomm2 from "../assets/images/Smartcomm2.png"
import mobixo1 from "../assets/images/Mobixo.png"
import chainticket1 from "../assets/images/Chainticket.png"

interface Project {
  id: string
  title: string
  category: string
  description: string
  icon: React.ReactNode
  stack: string[]
  github: string
  live: string
  images: string[]
}

const ProjectCard = ({ project, i, isDarkMode = true }: { project: Project; i: number; isDarkMode?: boolean }) => {
  const [activeImg, setActiveImg] = useState(0)
  const hasImages = project.images && project.images.length > 0

  useEffect(() => {
    if (!hasImages) return
    const interval = setInterval(() => {
      setActiveImg((prev) => (prev + 1) % project.images.length)
    }, 4500)
    return () => clearInterval(interval)
  }, [hasImages, project.images])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
      className={`glass rounded-2xl sm:rounded-[2rem] overflow-hidden group hover:border-primary/50 transition-all duration-500 h-full flex flex-col ${
        isDarkMode 
          ? "" 
          : "border border-slate-200/80 shadow-md shadow-slate-100/50 hover:shadow-xl hover:shadow-slate-200/50"
      }`}
    >
      <div className="aspect-[16/10] bg-bg-dark/50 flex items-center justify-center relative overflow-hidden">
        {hasImages ? (
          <div className="absolute inset-0 w-full h-full">
            {project.images.map((img: string, imgIdx: number) => (
              <motion.img
                key={img}
                src={img}
                alt={`${project.title} screenshot ${imgIdx + 1}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: imgIdx === activeImg ? 1 : 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            ))}
            {/* Ambient dark overlay gradient to ensure high legibility for tags & pagination */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 opacity-80 group-hover:opacity-70 transition-opacity z-10" />
            
            {/* Premium Pagination dot indicators */}
            <div className="absolute top-4 right-4 flex gap-1.5 z-20">
              {project.images.map((_, imgIdx: number) => (
                <button
                  key={imgIdx}
                  onClick={(e) => {
                    e.stopPropagation()
                    e.preventDefault()
                    setActiveImg(imgIdx)
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    imgIdx === activeImg ? "bg-primary w-3.5" : "bg-white/40 hover:bg-white/80"
                  }`}
                  aria-label={`Go to image ${imgIdx + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent group-hover:opacity-100 opacity-0 transition-opacity" />
            <div className="group-hover:scale-110 transition-transform duration-700">
              {project.icon}
            </div>
          </>
        )}
        
        {/* Floating tech stack tags */}
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 z-20">
          {project.stack.map(tech => (
            <span key={tech} className="text-[8px] font-black uppercase tracking-widest px-2.5 py-1 bg-black/60 border border-white/5 backdrop-blur-md rounded-full text-white/90">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between space-y-6">
        <div className="space-y-4">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-primary font-black mb-2">{project.category}</div>
            <h3 className={`text-2xl font-black font-display tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{project.title}</h3>
          </div>
          
          <p className={`text-sm font-medium leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>
            {project.description}
          </p>
        </div>

        <div className="flex items-center space-x-4 pt-2">
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 glass rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              isDarkMode 
                ? 'bg-white/5 hover:bg-white/10 text-white' 
                : 'bg-slate-100/90 border border-slate-200 text-slate-800 hover:bg-slate-200'
            }`}
          >
            <ExternalLink size={14} className="text-primary" />
            <span>Live Demo</span>
          </motion.a>
          
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-12 h-12 glass rounded-full flex items-center justify-center transition-all ${
              isDarkMode 
                ? 'hover:bg-white/10' 
                : 'bg-slate-100/90 border border-slate-200 hover:bg-slate-200'
            }`}
          >
            <Github size={18} className={isDarkMode ? "text-gray-400" : "text-slate-700"} />
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

const Projects = ({ isDarkMode = true }: { isDarkMode?: boolean }) => {
  const projects: Project[] = [
    {
      id: "01",
      title: "Mobixo",
      category: "E-Commerce Web Application",
      description: "A  e-commerce platform designed for product browsing, real-time cart, product listings, and cinematic UI/UX.",
      icon: <ShoppingCart size={40} className="text-primary/40 group-hover:text-primary transition-colors duration-500" />,
      stack: ["React", "Node.js", "My Sql"],
      github: "#",
      live: "#",
      images: [mobixo1]
    },
    {
      id: "02",
      title: "Smartcomm",
      category: "Community Management System",
      description: "Modern community management platform focused on seamless communication, user engagement, and  administrative workflows.",
      icon: <Users size={40} className="text-secondary/40 group-hover:text-secondary transition-colors duration-500" />,
      stack: ["React", "Node.js", "Superbase", "AI chatbot"],
      github: "https://github.com/rishwith08/Smartcomm",
      live: "https://smartcomm.onrender.com/",
      images: [smartcomm1, smartcomm2]
    },
    {
      id: "03",
      title: "ChainTicket",
      category: "Blockchain Based ticketing Platform",
      description: "Secure digital ticketing platform designed to provide transparent booking, seamless verification, and modern user experiences..",
      icon: <Hexagon size={40} className="text-blue-400/40 group-hover:text-blue-400 transition-colors duration-500" />,
      stack: [ "Metamask", "React", "Superbase"],
      github: "https://github.com/rishwith08/blockchain-ticket-system",
      live: "https://blockchain-ticket-frontend.onrender.com/",
      images: [chainticket1]
    }
  ]

  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.03),transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div>
            <span className="text-[10px] text-primary uppercase tracking-[0.5em] font-black block mb-4">Digital Experiences I've Built</span>
            <h2 className={`text-5xl md:text-6xl font-black font-display tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>PROJECTS</h2>
          </div>
          <div className="mt-6 md:mt-0">
            <span className={`text-sm font-medium tracking-widest uppercase ${isDarkMode ? 'text-gray-500' : 'text-slate-400'}`}>Interactive experiences with modern UI systems</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {projects.map((project, i) => (
            <div key={project.id}>
              <ProjectCard project={project} i={i} isDarkMode={isDarkMode} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
