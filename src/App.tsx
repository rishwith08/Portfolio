/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Certifications from "./components/Certifications"
import Education from "./components/Education"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import CustomCursor from "./components/CustomCursor"
import ClickSpark from "./components/ClickSpark"
import Particles from "./components/Particles"
import { motion, AnimatePresence } from "motion/react"

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true)

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    document.body.classList.toggle("light-mode")
  }

  return (
    <ClickSpark
      sparkColor="#6366F1"
      sparkSize={10}
      sparkRadius={20}
      sparkCount={12}
      duration={500}
    >
      <div className={`selection:bg-primary/30 min-h-screen relative transition-colors duration-500`}>
        <CustomCursor isDarkMode={isDarkMode} />
        {/* Background FX */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <Particles
            particleColors={isDarkMode ? ['#6366F1', '#A855F7', '#ffffff'] : ['#6366F1', '#A855F7', '#94a3b8']}
            particleCount={100}
            particleSpread={12}
            speed={0.1}
            particleBaseSize={150}
            moveParticlesOnHover={true}
            particleHoverFactor={2}
            alphaParticles={true}
          />
          <div className="absolute inset-0 noise z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.03),transparent_70%)]" />
        </div>

        <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        
        <main className="relative z-10">
          <Hero isDarkMode={isDarkMode} />
          <About isDarkMode={isDarkMode} />
          <Skills isDarkMode={isDarkMode} />
          <Projects isDarkMode={isDarkMode} />
          <Certifications isDarkMode={isDarkMode} />
          <Education isDarkMode={isDarkMode} />
          <Contact isDarkMode={isDarkMode} />
        </main>

        <Footer isDarkMode={isDarkMode} />
      </div>
    </ClickSpark>
  )
}

