import { motion } from "motion/react"
import { GraduationCap } from "lucide-react"

const Education = ({ isDarkMode = true }: { isDarkMode?: boolean }) => {
  const steps = [
    {
      period: "2024 — 2028",
      title: "B.Tech CSE (Blockchain)",
      org: "Malla Reddy University",
      badge: "8.97 CGPA",
      desc: "Specializing in decentralized systems, cryptography, and smart contract development."
    },
    {
      period: "2022 — 2024",
      title: "Intermediate (MPC)",
      org: "Alphores Junior College",
      badge: "97.3% Percentage",
      desc: "Focused on Mathematics, Physics, and Chemistry with a strong academic record."
    },
    {
      period: "2022",
      title: "SSC",
      org: "Meridian High School",
      badge: "10th Grade",
      desc: "Completed secondary education with distinction."
    }
  ]

  return (
    <section id="education" className="py-32 px-6 relative">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <span className="text-[10px] text-primary uppercase tracking-[0.5em] font-black block mb-4">Academic Journey</span>
          <h2 className={`text-5xl md:text-6xl font-black font-display tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Education</h2>
          <GraduationCap className="mt-6 text-primary/40" size={32} />
        </div>

        <div className={`relative ml-2 sm:ml-12 border-l-2 pl-6 sm:pl-12 space-y-16 ${isDarkMode ? 'border-white/5' : 'border-slate-200'}`}>
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {/* Timeline Indicator */}
              <div className={`absolute -left-[32px] sm:-left-[58px] top-8 w-4 h-4 rounded-full border-2 border-primary ${
                isDarkMode ? 'bg-[#030014] shadow-[0_0_15px_#6366F1]' : 'bg-white shadow-[0_4px_10px_rgba(99,102,241,0.3)]'
              }`} />
              
              <div className={`glass p-6 sm:p-10 rounded-2xl sm:rounded-[2rem] max-w-3xl group hover:border-primary/50 transition-all duration-500 relative overflow-hidden ${
                isDarkMode ? '' : 'border border-slate-200 shadow-md shadow-slate-100/50 hover:shadow-xl hover:shadow-slate-200/50'
              }`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div className={`text-xs text-primary font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full w-fit ${
                    isDarkMode ? 'glass' : 'bg-slate-100 border border-slate-200'
                  }`}>
                    {step.period}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest text-secondary px-4 py-1.5 rounded-full border ${
                    isDarkMode ? 'glass border-secondary/20' : 'bg-purple-50/50 border-purple-200/40'
                  }`}>
                    {step.badge}
                  </span>
                </div>
                
                <h3 className={`text-2xl font-black font-display mb-2 tracking-tight group-hover:text-primary transition-colors ${
                  isDarkMode ? 'text-white' : 'text-slate-800'
                }`}>{step.title}</h3>
                <div className={`text-sm font-bold mb-6 uppercase tracking-widest ${isDarkMode ? 'text-gray-500' : 'text-slate-400'}`}>{step.org}</div>
                <p className={`text-sm leading-relaxed font-medium max-w-xl ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
