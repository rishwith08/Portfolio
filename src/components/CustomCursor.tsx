import { motion, AnimatePresence } from "motion/react"
import { useState, useEffect, useRef } from "react"

const CustomCursor = ({ isDarkMode = true }: { isDarkMode?: boolean }) => {
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  
  // High performance tracking using Refs and rAF
  const cursorRef = useRef<HTMLDivElement>(null)
  const mousePos = useRef({ x: 0, y: 0 })
  const cursorPos = useRef({ x: 0, y: 0 })
  const vel = useRef({ x: 0, y: 0 })
  const angle = useRef(0)
  const requestRef = useRef<number>(null)

  // Lerp smoothing constant
  const LERP_FACTOR = 0.15

  const animate = () => {
    if (!cursorRef.current) return

    // Lerp position
    cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * LERP_FACTOR
    cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * LERP_FACTOR

    // Calculate velocity and angle for banking effect
    const dx = cursorPos.current.x - mousePos.current.x
    const dy = cursorPos.current.y - mousePos.current.y
    
    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      // Rotation targets the direction of travel
      const targetAngle = Math.atan2(-dy, -dx) * (180 / Math.PI) + 90
      
      // Smoothly rotate towards target angle
      let diff = targetAngle - angle.current
      while (diff < -180) diff += 360
      while (diff > 180) diff -= 360
      angle.current += diff * 0.1
    }

    // Apply transforms directly to DOM for maximum performance
    cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0) rotate(${angle.current}deg)`
    
    requestRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX
      mousePos.current.y = e.clientY
      
      // Hover detection - only update state if state actually changes
      const target = e.target as HTMLElement
      const isInteractive = !!target.closest("button, a, input, textarea, [role='button'], .group")
      setIsHovering(prev => {
        if (prev !== isInteractive) return isInteractive
        return prev
      })
    }

    const handleMouseDown = () => setIsClicking(prev => prev ? prev : true)
    const handleMouseUp = () => setIsClicking(prev => prev ? false : prev)

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)
    
    requestRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[10000]">
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transition: "scale 0.2s cubic-bezier(0.23, 1, 0.32, 1)" }}
      >
        <motion.div 
          className="relative -translate-x-1/2 -translate-y-1/2"
          animate={{
            scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
          }}
        >
          {/* Main Paper Plane Icon */}
          <svg 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none" 
            className={`transition-all duration-300 ${isHovering ? "text-primary filter drop-shadow-[0_0_12px_rgba(99,102,241,0.8)]" : (isDarkMode ? "text-white opacity-80" : "text-gray-800 opacity-90")}`}
          >
            {/* Outer Wings */}
            <path 
              d="M12 2L3 21L12 18L21 21L12 2Z" 
              fill="currentColor" 
              fillOpacity={isHovering ? "0.3" : "0.1"}
              stroke="currentColor"
              strokeWidth="0.5"
            />
            {/* Left Fold Detail */}
            <path 
              d="M12 2L3 21L12 18V2Z" 
              fill="currentColor" 
              fillOpacity={isHovering ? "0.5" : "0.2"}
            />
            {/* Dashed Texture for Origami feel */}
            <path 
              d="M12 6L6 19" 
              stroke="currentColor" 
              strokeWidth="0.5" 
              strokeDasharray="1 2"
              opacity="0.6"
            />
            <path 
              d="M12 6L18 19" 
              stroke="currentColor" 
              strokeWidth="0.5" 
              strokeDasharray="1 2"
              opacity="0.6"
            />
            {/* Center spine */}
            <path d="M12 2V18" stroke="currentColor" strokeWidth="1" opacity="0.8" />
            
            {/* Speed sparks at target */}
            <motion.g animate={isHovering ? { opacity: 1, y: -2 } : { opacity: 0, y: 0 }}>
              <path d="M12 0V-4" stroke="currentColor" strokeWidth="1" />
              <path d="M8 -2L6 -5" stroke="currentColor" strokeWidth="1" />
              <path d="M16 -2L18 -5" stroke="currentColor" strokeWidth="1" />
            </motion.g>
          </svg>

          {/* Dynamic Glow Aura */}
          <AnimatePresence>
            {isHovering && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 0.4, scale: 1.5 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="absolute inset-0 bg-primary/20 rounded-full blur-2xl -z-10"
              />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}

export default CustomCursor

