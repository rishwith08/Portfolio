import { motion } from "motion/react"
import { Github, Linkedin, Mail } from "lucide-react"

const Footer = ({ isDarkMode = true }: { isDarkMode?: boolean }) => {
  return (
    <footer className={`relative overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-[#030014]/40 text-white' : 'bg-slate-50/40 text-slate-900'}`}>
      {/* Subtle top border & glowing divider line above footer */}
      <div className={`relative w-full h-[1px] ${isDarkMode ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-slate-200 to-transparent'}`}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent blur-[1px]" />
      </div>

      {/* Cinematic soft radial gradient glow background */}
      <div className="absolute inset-x-0 top-0 h-full pointer-events-none overflow-hidden select-none">
        <div className={`absolute left-1/2 -translate-x-1/2 -top-12 w-[600px] h-[300px] rounded-full blur-[80px] ${
          isDarkMode 
            ? 'bg-gradient-to-b from-primary/10 via-secondary/5 to-transparent opacity-80' 
            : 'bg-gradient-to-b from-primary/5 via-secondary/3 to-transparent opacity-40'
        }`} />
      </div>

      {/* Centered content with compact, balanced spacing */}
      <div className="max-w-4xl mx-auto relative z-10 px-6 pt-12 pb-8 flex flex-col items-center text-center">
        {/* Name Stack with premium typography and dynamic hover */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center group cursor-pointer"
        >
          <h3 className={`font-display font-black text-2xl sm:text-3xl tracking-tight uppercase leading-none ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
            VUDEM RISHWITH
          </h3>
          <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight uppercase leading-none mt-1">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              REDDY
            </span>
          </h3>
        </motion.div>

        {/* Minimal Modern Tagline */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className={`text-xs sm:text-sm mt-4 max-w-md mx-auto leading-relaxed font-medium ${
            isDarkMode ? 'text-gray-400' : 'text-slate-500'
          }`}
        >
          Crafting immersive and modern digital experiences.
        </motion.p>

        {/* Centered Social Icons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex items-center justify-center gap-5 mt-6 mb-8"
        >
          {[
            { 
              id: "github",
              icon: <Github size={18} />, 
              url: "https://github.com/rishwith08",
              label: "GitHub" 
            },
            { 
              id: "linkedin",
              icon: <Linkedin size={18} />, 
              url: "https://www.linkedin.com/in/rishwith-reddy-vudem/",
              label: "LinkedIn" 
            },
            { 
              id: "mail",
              icon: <Mail size={18} />, 
              url: "mailto:vrishwithreddy@gmail.com",
              label: "Mail" 
            }
          ].map((item) => (
            <motion.a
              key={item.id}
              id={`footer-${item.id}-link`}
              href={item.url}
              target={item.id !== "mail" ? "_blank" : "_self"}
              rel={item.id !== "mail" ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (item.id === "mail") {
                  e.preventDefault()
                  window.location.href = item.url
                }
              }}
              whileHover={{ 
                scale: 1.12, 
                y: -4,
              }}
              whileTap={{ scale: 0.95 }}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-all relative overflow-hidden group cursor-pointer ${
                isDarkMode 
                  ? 'glass hover:border-primary/40 hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] text-white' 
                  : 'bg-white border border-slate-200 shadow-sm hover:border-primary/40 hover:shadow-[0_4px_12px_rgba(99,102,241,0.15)] text-slate-700 hover:text-primary'
              }`}
              aria-label={item.label}
            >
              {/* Internal subtle smooth hover glow circle */}
              <span className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" id={`footer-${item.id}-glow`} />
              <span className="relative z-10" id={`footer-${item.id}-icon`}>{item.icon}</span>
            </motion.a>
          ))}
        </motion.div>

        {/* Minimal Bottom Text */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className={`text-[10px] uppercase font-bold tracking-[0.2em] pt-4 border-t w-full max-w-xs ${
            isDarkMode ? 'border-white/5 text-gray-600' : 'border-slate-200/60 text-slate-450'
          }`}
        >
          © 2026 Vudem Rishwith Reddy
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
