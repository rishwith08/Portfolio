import { motion } from "motion/react"
import { Menu, X, Sun, Moon, Download } from "lucide-react"
import { useState, useEffect } from "react"
import { generateResumePDF } from "../utils/resumeGenerator"

interface NavbarProps {
  isDarkMode: boolean
  toggleTheme: () => void
}

const Navbar = ({ isDarkMode, toggleTheme }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certificates", href: "#certificates" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "py-3 glass" : "py-6 bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col group cursor-pointer"
        >
          <span className={`font-display font-black text-base sm:text-xl leading-none tracking-tighter uppercase group-hover:text-primary transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>VUDEM RISHWITH</span>
          <span className={`font-display font-black text-base sm:text-xl leading-none tracking-tighter uppercase group-hover:text-primary transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>REDDY</span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="text-[10px] uppercase tracking-[0.2em] hover:text-primary transition-all text-gray-400 font-bold relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full glass hover:bg-primary/20 transition-colors cursor-pointer ${isDarkMode ? 'text-white' : 'text-slate-900 border border-slate-200'}`}
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          
          <motion.button
            onClick={generateResumePDF}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-5 py-2.5 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-secondary transition-all shadow-lg shadow-primary/20 cursor-pointer"
          >
            <Download size={14} />
            <span>Resume</span>
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center space-x-4">
          <button 
            onClick={toggleTheme} 
            className={`p-2 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className={`transition-colors duration-300 focus:outline-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`lg:hidden absolute top-full w-full glass py-8 border-t ${isDarkMode ? 'border-white/5' : 'border-slate-200'}`}
        >
          <div className="flex flex-col items-center space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-xs uppercase tracking-widest hover:text-primary transition-colors font-bold ${isDarkMode ? 'text-white shadow-sm' : 'text-slate-800'}`}
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={generateResumePDF} 
              className="px-8 py-3 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full cursor-pointer"
            >
              Download Resume
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  )
}

export default Navbar
