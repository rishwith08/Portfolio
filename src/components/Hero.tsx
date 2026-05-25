import { motion, AnimatePresence } from "motion/react"
import { Download, ArrowRight } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { generateResumePDF } from "../utils/resumeGenerator"

// Custom Hook for typing carousel with high stability
const useTypewriter = (phrases: string[], speed = 60, delay = 2500) => {
  const [currentText, setCurrentText] = useState("")
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timer: any
    const fullText = phrases[phraseIdx]

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1))
      }, speed / 2)
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1))
      }, speed)
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), delay)
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false)
      setPhraseIdx((prev) => (prev + 1) % phrases.length)
    }

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, phraseIdx, phrases, speed, delay])

  return currentText
}

// Interactive Holographic Core Canvas Component
const HolographicCore = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const smoothMouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      // normalise mouse coords relative to center (-1 to 1)
      const x = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2))
      const y = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2))
      mouseRef.current = { x: Math.min(Math.max(x, -1.5), 1.5), y: Math.min(Math.max(y, -1.5), 1.5) }
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let width = canvas.width
    let height = canvas.height
    let dimensionScale = 1

    const resize = () => {
      if (!canvas || !canvas.parentElement) return
      const rect = canvas.parentElement.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * window.devicePixelRatio
      canvas.height = height * window.devicePixelRatio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      
      // Dynamic scale proportion based on a reference parent size (420px)
      dimensionScale = Math.min(1.0, width / 420)
    }

    resize()
    window.addEventListener("resize", resize)

    // Generate 3D point grid for our wireframe sphere
    interface Point3D {
      x: number
      y: number
      z: number
    }

    const spherePoints: Point3D[] = []
    const latCount = 7
    const lonCount = 12
    const radius = 95

    for (let i = 0; i <= latCount; i++) {
      const lat = (i * Math.PI) / latCount - Math.PI / 2
      for (let j = 0; j < lonCount; j++) {
        const lon = (j * 2 * Math.PI) / lonCount
        spherePoints.push({
          x: radius * Math.cos(lat) * Math.cos(lon),
          y: radius * Math.sin(lat),
          z: radius * Math.cos(lat) * Math.sin(lon)
        })
      }
    }

    // Generate random cloud of particles inside
    const particles: (Point3D & { size: number; speed: number })[] = []
    for (let i = 0; i < 45; i++) {
      const r = Math.random() * 85
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      particles.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        size: Math.random() * 1.6 + 0.6,
        speed: Math.random() * 0.02 + 0.005
      })
    }

    // Generate rings (satellite orbits)
    const ringPoints: Point3D[] = []
    const ringRadius = 140
    const ringPointCount = 36
    for (let i = 0; i < ringPointCount; i++) {
      const theta = (i * 2 * Math.PI) / ringPointCount
      ringPoints.push({
        x: ringRadius * Math.cos(theta),
        y: 0,
        z: ringRadius * Math.sin(theta)
      })
    }

    let rotX = 0
    let rotY = 0

    const rotateX = (p: Point3D, angle: number): Point3D => {
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      return {
        x: p.x,
        y: p.y * cos - p.z * sin,
        z: p.y * sin + p.z * cos
      }
    }

    const rotateY = (p: Point3D, angle: number): Point3D => {
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      return {
        x: p.x * cos + p.z * sin,
        y: p.y,
        z: -p.x * sin + p.z * cos
      }
    }

    const draw = (timestamp: number) => {
      ctx.clearRect(0, 0, width, height)

      // Smooth mouse coordination with simple lerp
      smoothMouse.current.x += (mouseRef.current.x - smoothMouse.current.x) * 0.06
      smoothMouse.current.y += (mouseRef.current.y - smoothMouse.current.y) * 0.06

      // Add default rotation plus cursor response
      rotY += 0.002
      rotX = Math.sin(timestamp * 0.0001) * 0.08 // generic micro wave

      const angleY = rotY + smoothMouse.current.x * 0.5
      const angleX = rotX + smoothMouse.current.y * 0.5

      const centerX = width / 2
      const centerY = height / 2
      const fov = 380

      // Helper to project point to screen coordinates
      const project = (p: Point3D) => {
        let rotated = rotateY(p, angleY)
        rotated = rotateX(rotated, angleX)
        const scale = (fov / (fov + rotated.z)) * dimensionScale
        return {
          px: rotated.x * scale + centerX,
          py: rotated.y * scale + centerY,
          z: rotated.z,
          opacity: Math.max(0.1, Math.min(1, (fov - rotated.z) / fov))
        }
      }

      // Draw active background radial glows from central core
      const glow = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, (radius + 50) * dimensionScale)
      glow.addColorStop(0, "rgba(99, 102, 241, 0.16)")
      glow.addColorStop(0.5, "rgba(168, 85, 247, 0.04)")
      glow.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(centerX, centerY, (radius + 70) * dimensionScale, 0, Math.PI * 2)
      ctx.fill()

      // Render projected points grid for sphere
      const projectedSphere = spherePoints.map(p => project(p))

      // Central Pulsating Core Glowing Arc
      const pulseScale = 1 + Math.sin(timestamp * 0.0035) * 0.06
      const coreGlow = ctx.createRadialGradient(centerX, centerY, 1, centerX, centerY, 28 * pulseScale * dimensionScale)
      coreGlow.addColorStop(0, "rgba(255, 255, 255, 0.8)")
      coreGlow.addColorStop(0.3, "rgba(99, 102, 241, 0.5)")
      coreGlow.addColorStop(0.7, "rgba(168, 85, 247, 0.25)")
      coreGlow.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = coreGlow
      ctx.beginPath()
      ctx.arc(centerX, centerY, 32 * pulseScale * dimensionScale, 0, Math.PI * 2)
      ctx.fill()

      // Set standard line layouts
      ctx.lineWidth = 0.5
      ctx.lineCap = "round"

      // Draw longitude/latitude vertical lines with a nice gradient stroke
      for (let lat = 0; lat <= latCount; lat++) {
        for (let lon = 0; lon < lonCount; lon++) {
          const currIdx = lat * lonCount + lon
          const nextLonIdx = lat * lonCount + ((lon + 1) % lonCount)
          const curr = projectedSphere[currIdx]
          const nextLon = projectedSphere[nextLonIdx]

          // Horizontal grid lines
          if (curr && nextLon) {
            const zAvg = (curr.z + nextLon.z) / 2
            const calculatedOpacity = Math.max(0.04, Math.min(0.5, (fov - zAvg) / fov)) * 0.55
            ctx.strokeStyle = `rgba(99, 102, 241, ${calculatedOpacity})`
            ctx.beginPath()
            ctx.moveTo(curr.px, curr.py)
            ctx.lineTo(nextLon.px, nextLon.py)
            ctx.stroke()
          }

          // Vertical grid lines
          if (lat < latCount) {
            const nextLatIdx = (lat + 1) * lonCount + lon
            const nextLat = projectedSphere[nextLatIdx]
            if (curr && nextLat) {
              const zAvg = (curr.z + nextLat.z) / 2
              const calculatedOpacity = Math.max(0.04, Math.min(0.5, (fov - zAvg) / fov)) * 0.45
              ctx.strokeStyle = `rgba(168, 85, 247, ${calculatedOpacity})`
              ctx.beginPath()
              ctx.moveTo(curr.px, curr.py)
              ctx.lineTo(nextLat.px, nextLat.py)
              ctx.stroke()
            }
          }
        }
      }

      // Draw Orbiting Satellite Guide Rings
      const projectedRing = ringPoints.map(p => project(p))
      ctx.lineWidth = 0.75
      for (let i = 0; i < projectedRing.length; i++) {
        const curr = projectedRing[i]
        const next = projectedRing[(i + 1) % projectedRing.length]
        if (curr && next) {
          const zAvg = (curr.z + next.z) / 2
          const calculatedOpacity = Math.max(0.03, Math.min(0.7, (fov - zAvg) / fov)) * 0.6
          ctx.strokeStyle = `rgba(168, 85, 247, ${calculatedOpacity})`
          ctx.beginPath()
          ctx.moveTo(curr.px, curr.py)
          ctx.lineTo(next.px, next.py)
          ctx.stroke()
        }
      }

      // Render projected inner core floating elements
      particles.forEach((p) => {
        // Rotate particle smoothly
        const localAngY = angleY + timestamp * 0.00008
        let rotP = rotateY(p, localAngY)
        rotP = rotateX(rotP, angleX)
        
        const scale = (fov / (fov + rotP.z)) * dimensionScale
        const px = rotP.x * scale + centerX
        const py = rotP.y * scale + centerY
        const op = Math.max(0.1, Math.min(1.0, (fov - rotP.z) / fov))

        ctx.fillStyle = `rgba(255, 255, 255, ${op * 0.75})`
        ctx.beginPath()
        ctx.arc(px, py, p.size * scale * pulseScale, 0, Math.PI * 2)
        ctx.fill()
        
        ctx.fillStyle = `rgba(99, 102, 241, ${op * 0.25})`
        ctx.beginPath()
        ctx.arc(px, py, p.size * scale * 4.0, 0, Math.PI * 2)
        ctx.fill()
      })

      // Orbiting Active Node (Holographic Beacon)
      const satAngle = timestamp * 0.0012
      const sat3D = {
        x: ringRadius * Math.cos(satAngle),
        y: Math.sin(satAngle * 2) * 20,
        z: ringRadius * Math.sin(satAngle)
      }
      const satProj = project(sat3D)
      
      // Orbiting Satellite Glowing Aura (replaces slow canvas shadowBlur)
      ctx.fillStyle = "rgba(99, 102, 241, 0.15)"
      ctx.beginPath()
      ctx.arc(satProj.px, satProj.py, 14 * dimensionScale, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = "rgba(99, 102, 241, 0.5)"
      ctx.beginPath()
      ctx.arc(satProj.px, satProj.py, 8 * dimensionScale, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = "rgba(255, 255, 255, 1)"
      ctx.beginPath()
      ctx.arc(satProj.px, satProj.py, 4.5 * dimensionScale, 0, Math.PI * 2)
      ctx.fill()

      animationFrameId = requestAnimationFrame(draw)
    }

    animationFrameId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative w-full h-[320px] md:h-[500px] flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 block pointer-events-none" />
    </div>
  )
}

const Hero = ({ isDarkMode = true }: { isDarkMode?: boolean }) => {
  const dynamicWords = ["IMMERSIVE", "INTERACTIVE", "MODERN", "NEXT-GEN"]
  const [wordIdx, setWordIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % dynamicWords.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  const typewriterPhrases = [
    "Building Modern Interfaces",
    "Creating Interactive Experiences",
    "Designing Smooth UI Systems",
    "Crafting Premium Web Experiences",
    "Developing Scalable Frontends"
  ]
  const currentStatusText = useTypewriter(typewriterPhrases, 55, 2500)

  // Subtle floating motion delay generator
  const floatingAnimation = (delayFraction: number) => ({
    y: [0, -12, 0],
    x: [0, 6, 0],
    transition: {
      duration: 5 + delayFraction * 2,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delayFraction
    }
  })

  // Framer Motion CTA Sweep effects
  const sweepVariants = {
    initial: { x: "-100%" },
    hover: { 
      x: "100%", 
      transition: { 
        repeat: Infinity, 
        repeatDelay: 1.2, 
        duration: 0.9, 
        ease: "easeInOut" 
      } 
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center pt-28 pb-16 px-6 relative overflow-hidden">
      {/* Background Radial Ambiance */}
      <div className="absolute top-1/4 -left-10 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -right-10 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px] pointer-events-none animate-pulse" />

      {/* Grid Pattern Background overlay - responsive line colors */}
      <div className={`absolute inset-0 bg-[linear-gradient(to_right,${isDarkMode ? 'rgba(255,255,255,0.015)' : 'rgba(0,0,0,0.035)'}_1px,transparent_1px),linear-gradient(to_bottom,${isDarkMode ? 'rgba(255,255,255,0.015)' : 'rgba(0,0,0,0.035)'}_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none`} />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column Content Section */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left items-start">
            
            {/* Project Availability Banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`inline-flex items-center space-x-2.5 px-4.5 py-2 rounded-full border backdrop-blur-md mb-8 ${isDarkMode ? 'bg-white/[0.02] border-white/5' : 'bg-slate-50 border-slate-200/80 shadow-sm shadow-slate-100/50'}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className={`text-[9px] font-black uppercase tracking-[0.25em] ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>OPEN TO CREATIVE OPPORTUNITIES</span>
            </motion.div>

            {/* Cinematic Main Heading */}
            <h1 className={`text-4xl sm:text-5xl md:text-7xl font-black font-display leading-[0.95] mb-6 tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              <span className={`block ${isDarkMode ? 'opacity-90' : 'opacity-100'}`}>CRAFTING</span>
              
              {/* Animated Gradient Display Middle Word */}
              <div className="min-h-[1.12em] py-1 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIdx}
                    initial={{ opacity: 0, y: 15, rotateX: -15 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -15, rotateX: 15 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-pink-500 drop-shadow-[0_0_20px_rgba(168,85,247,0.35)] block font-black leading-[1.0]"
                  >
                    {dynamicWords[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
              
              <span className={`block ${isDarkMode ? 'opacity-90' : 'opacity-100'}`}>INTERFACES</span>
            </h1>

            {/* Dynamic Interactive Looping Status Key */}
            <div className="h-8 flex items-center mb-6 pl-1 border-l-2 border-primary/40">
              <span className="text-primary font-mono text-sm md:text-lg font-black tracking-wide">
                &gt; {currentStatusText}
                <span className="animate-pulse font-medium">|</span>
              </span>
            </div>

          

            {/* Interactive CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-wrap gap-5"
            >
              <motion.a
                href="#projects"
                whileHover="hover"
                whileTap={{ scale: 0.96 }}
                className="group relative overflow-hidden flex items-center space-x-3.5 px-8 py-[18px] bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-lg hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all ease-out duration-300 pointer-events-auto"
              >
                {/* Framer-Motion based Sweep layout */}
                <motion.span 
                  variants={sweepVariants}
                  initial="initial"
                  whileHover="hover"
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                />
                <span className="relative z-10">View Work</span>
                <ArrowRight size={14} className="relative z-10 group-hover:translate-x-1.5 transition-transform duration-300" />
              </motion.a>

              <motion.button
                onClick={generateResumePDF}
                whileHover="hover"
                whileTap={{ scale: 0.96 }}
                className={`group relative overflow-hidden flex items-center space-x-3.5 px-8 py-[18px] border backdrop-blur-md text-[10px] font-black uppercase tracking-[0.3em] rounded-full transition-all duration-300 pointer-events-auto cursor-pointer ${
                  isDarkMode 
                    ? "bg-white/[0.02] border-white/5 text-white hover:border-primary/50 hover:bg-white/[0.04] hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]" 
                    : "bg-slate-100 border-slate-200/80 text-slate-800 hover:border-primary/50 hover:bg-slate-200/80 hover:shadow-[0_5px_15px_rgba(99,102,241,0.08)]"
                }`}
              >
                <motion.span 
                  variants={sweepVariants}
                  initial="initial"
                  whileHover="hover"
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                />
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <Download size={14} />
                <span>Resume</span>
              </motion.button>
            </motion.div>

          </div>

          {/* Right Column Interactive 3D Visual Section */}
          <div className="lg:col-span-5 relative flex justify-center items-center h-[340px] md:h-[520px]">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-full max-w-[420px] h-full flex items-center justify-center"
            >
              {/* 3D Dynamic Interactive Canvas */}
              <HolographicCore />

              {/* Float Glassmorphism Badge 1: Frontend */}
              <motion.div
                animate={floatingAnimation(0)}
                className={`absolute top-10 left-4 md:-left-4 xs:top-14 xs:left-6 px-3.5 sm:px-4 py-1.5 sm:py-2 border backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-2.5 ${
                  isDarkMode 
                    ? "bg-white/[0.02] border-white/5 text-gray-300 shadow-2xl" 
                    : "bg-white/80 border-slate-200/60 text-slate-700 shadow-lg shadow-slate-100"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#6366F1]" />
                <span className="text-[8px] sm:text-[9px] uppercase font-black tracking-[0.2em]">Frontend</span>
              </motion.div>

              {/* Float Glassmorphism Badge 2: UI Systems */}
              <motion.div
                animate={floatingAnimation(1.2)}
                className={`absolute top-4 right-4 md:-right-4 xs:top-8 xs:right-6 px-3.5 sm:px-4 py-1.5 sm:py-2 border backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-2.5 ${
                  isDarkMode 
                    ? "bg-white/[0.02] border-white/5 text-gray-300 shadow-2xl" 
                    : "bg-white/80 border-slate-200/60 text-slate-700 shadow-lg shadow-slate-100"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_#A855F7]" />
                <span className="text-[8px] sm:text-[9px] uppercase font-black tracking-[0.2em]">UI Systems</span>
              </motion.div>

              {/* Float Glassmorphism Badge 3: Interactive Design */}
              <motion.div
                animate={floatingAnimation(1.8)}
                className={`absolute bottom-10 left-2 md:-left-8 px-3.5 sm:px-4 py-1.5 sm:py-2 border backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-2.5 ${
                  isDarkMode 
                    ? "bg-white/[0.02] border-white/5 text-gray-300 shadow-2xl" 
                    : "bg-white/80 border-slate-200/60 text-slate-700 shadow-lg shadow-slate-100"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500 shadow-[0_0_8px_#ec4899]" />
                <span className="text-[8px] sm:text-[9px] uppercase font-black tracking-[0.2em]">Interactive Design</span>
              </motion.div>

              {/* Float Glassmorphism Badge 4: Creative Thinker */}
              <motion.div
                animate={floatingAnimation(0.6)}
                className={`absolute bottom-4 right-4 md:-right-8 px-3.5 sm:px-4 py-1.5 sm:py-2 border backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-2.5 ${
                  isDarkMode 
                    ? "bg-white/[0.02] border-white/5 text-gray-300 shadow-2xl" 
                    : "bg-white/80 border-slate-200/60 text-slate-700 shadow-lg shadow-slate-100"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgb(52,211,153)]" />
                <span className="text-[8px] sm:text-[9px] uppercase font-black tracking-[0.2em]">Creative Thinker</span>
              </motion.div>

              {/* Outer Glow behind the Canvas */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-secondary/5 to-transparent rounded-full filter blur-[80px] -z-10 pointer-events-none" />

            </motion.div>

          </div>

        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0, y: -5 }}
        animate={{ 
          opacity: [0.5, 1, 0.5],
          y: [0, 6, 0]
        }}
        transition={{ 
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.2
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none"
      >
        <span className={`text-[11px] sm:text-xs uppercase tracking-[0.45em] font-black ${isDarkMode ? 'text-white drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]' : 'text-slate-800'}`}>Scroll</span>
        <div className={`w-[2px] h-12 bg-gradient-to-b from-primary via-secondary to-transparent rounded-full ${isDarkMode ? 'shadow-[0_0_8px_rgba(99,102,241,0.5)]' : ''}`} />
      </motion.div>
    </section>
  )
}

export default Hero
