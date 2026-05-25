import { motion } from "motion/react"
import { 
  Code2, Monitor, UserCheck, Figma, GitBranch, Github, Coffee, 
  Layout, Paintbrush, Users, Lightbulb, RefreshCw, MessageSquare, Terminal 
} from "lucide-react"

const getSkillIcon = (skill: string, isDarkMode = true) => {
  const wrapperClass = `w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-300 shadow-md ${
    isDarkMode 
      ? "bg-white/[0.02] border border-white/5 group-hover/item:border-primary/20" 
      : "bg-slate-100 border-slate-200/80 group-hover/item:border-primary/30"
  }`;
  const iconClass = "w-4 h-4";

  switch (skill) {
    // Programming
    case "Python":
      return (
        <div className={wrapperClass}>
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            <path d="M11.97 2c-1.35 0-2.6.1-3.56.28-2.35.45-3.1 1.74-3.1 3.9v2.15h6.81v.83h-9.6c-2.18 0-3.5 1.25-3.5 3.52v2.73c0 1.95.95 3.32 3.1 3.65.92.14 2 .18 3.1.18v-2.83c0-2.1 1.05-3.53 3.54-3.53h6.8v-3.26c0-2.15-.95-3.41-3.1-3.86C14.54 2.1 13.3 2 11.97 2z" fill="#3776AB" />
            <path d="M12.03 22c1.35 0 2.6-.1 3.57-.28 2.34-.45 3.09-1.74 3.09-3.9v-2.15H11.88v-.83h9.6c2.18 0 3.5-1.25 3.5-3.52v-2.73c0-1.95-.95-3.32-3.1-3.65-.92-.14-2-.18-3.1-.18v2.83c0 2.1-1.05 3.53-3.54 3.53h-6.8v3.26c0 2.15.95 3.42 3.1 3.86.92.18 2.17.28 3.5.28z" fill="#FFE01B" />
            <circle cx="9" cy="5.5" r="0.75" fill="#f8fafc" />
            <circle cx="15" cy="18.5" r="0.75" fill="#1e293b" />
          </svg>
        </div>
      );
    case "Java":
      return (
        <div className={wrapperClass}>
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            {/* Steam strands */}
            <path d="M11.5 2c-.4.8-.8 1.6-.8 2.8 0 1.6 1.2 2.4 2 3.2s.8 2 0 2.8" stroke="#EA2D12" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M13.8 1.2c-.4.6-.8 1.4-.8 2.4 0 1.4 1.2 2.1 1.6 2.8s.4 1.6 0 2.4" stroke="#F89820" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M9.2 3.2c-.2.5-.5 1.1-.5 1.8 0 1.1.8 1.6 1.1 2.2s.3 1.3 0 1.8" stroke="#EA2D12" strokeWidth="1.0" strokeLinecap="round" />
            {/* Cup */}
            <path d="M6.5 12c0 2.6 2.2 4.8 4.8 4.8h1.4c2.6 0 4.8-2.2 4.8-4.8H6.5z" fill="#5382a1" />
            <path d="M16.5 12.4c1.1 0 2 .9 2 2s-.9 2-2 2h-.4v-4h.4z" stroke="#5382a1" strokeWidth="1.2" />
            {/* Cup base */}
            <path d="M4.8 17.6c0-.4.4-.8.8-.8h11.2c.4 0 .8.4.8.8s-.4.8-.8.8H5.6c-.4 0-.8-.4-.8-.8z" fill="#305875" />
          </svg>
        </div>
      );
    case "C":
      return (
        <div className={wrapperClass}>
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
            {/* Hexagonal shield representing C */}
            <path d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z" fill="#00599C" />
            {/* Inner 3D shading segment */}
            <path d="M12 3.2l7 4.1v9.4l-7 4.1V3.2z" fill="#004481" opacity="0.32" />
            {/* Letter C */}
            <path d="M15.5 8.5C14.8 7.6 13.5 7 12 7c-2.8 0-5 2.2-5 5s2.2 5 5 5c1.5 0 2.8-.6 3.5-1.5l1.6 1.6C16 18.8 14.2 20 12 20c-4.4 0-8-3.6-8-8s3.6-8 8-8c2.2 0 4 1.2 5.3 2.7l-1.8 1.8z" fill={isDarkMode ? "#FFFFFF" : "#1e293b"} />
          </svg>
        </div>
      );
    case "JavaScript":
      return (
        <div className={wrapperClass}>
          <svg className="w-4 h-4 text-[#F7DF1E] fill-current" viewBox="0 0 24 24">
            <path d="M0 0h24v24H0V0zm22.034 18.268c-.156-.84-.716-1.465-1.61-1.814-.525-.198-1.166-.233-1.533-.42-.236-.12-.358-.337-.358-.634 0-.326.248-.544.6-.544.356 0 .584.184.697.525l1.62-.976c-.347-.79-.887-1.393-2.316-1.393-1.47 0-2.433.864-2.433 2.147 0 1.108.64 1.81 1.61 2.19 1.025.396 1.704.597 1.704 1.108 0 .29-.232.51-.616.51-.415 0-.744-.22-1.027-.618l-1.5 1.012c.51.816 1.48 1.374 2.502 1.374 2.018 0 2.87-1.013 2.87-2.503zm-7.653-3.15h-2.12v8.66h2.12v-8.66z"/>
          </svg>
        </div>
      );
    // Frontend
    case "React":
      return (
        <div className={wrapperClass}>
          <svg className="w-4 h-4 text-[#61DAFB] animate-[spin_12s_linear_infinite]" viewBox="-11.5 -10.23174 23 20.46348" fill="none">
            <ellipse rx="11" ry="4.2" stroke="currentColor" strokeWidth="1"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)" stroke="currentColor" strokeWidth="1"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)" stroke="currentColor" strokeWidth="1"/>
            <circle r="2" fill="currentColor"/>
          </svg>
        </div>
      );
    case "HTML":
      return (
        <div className={wrapperClass}>
          <svg className="w-5 h-5 text-[#E34F26]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.731 8.647-.001.242-2.723H5.856l.727 8.179h8.435l-.307 3.435-2.711.732-2.711-.733-.172-1.95H6.402l.334 3.743L12 19.347l5.228-1.411.756-8.186H8.531z"/>
          </svg>
        </div>
      );
    case "CSS":
      return (
        <div className={wrapperClass}>
          <svg className="w-5 h-5 text-[#1572B6]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.03 9.75l-.232 2.724h-8.08l.24 2.719 2.536.685 2.533-.681.168-1.96H18.4l-.328 3.729L12 20.347l-6.072-1.637-.414-4.71H8.25l.2 2.26 3.55.95 3.551-.95.34-3.76H5.32l-.235-2.74h10.982l-.235-2.73H4.85l-.232-2.727h14.524l-.862 9.711z"/>
          </svg>
        </div>
      );
    // Tools
    case "Git":
      return (
        <div className={wrapperClass}>
          <GitBranch className={`${iconClass} text-[#F05032]`} />
        </div>
      );
    case "Github":
      return (
        <div className={wrapperClass}>
          <Github className={`${iconClass} ${isDarkMode ? 'text-white' : 'text-slate-800'}`} />
        </div>
      );
    case "VS Code":
      return (
        <div className={wrapperClass}>
          <Terminal className={`${iconClass} text-[#007ACC]`} />
        </div>
      );
    case "Figma":
      return (
        <div className={wrapperClass}>
          <Figma className={`${iconClass} text-[#F24E1E]`} />
        </div>
      );
    // Soft Skills
    case "Team Collaboration":
      return (
        <div className={wrapperClass}>
          <Users className={`${iconClass} text-pink-400`} />
        </div>
      );
    case "Problem Solving":
      return (
        <div className={wrapperClass}>
          <Lightbulb className={`${iconClass} text-amber-400`} />
        </div>
      );
    case "Adaptability":
      return (
        <div className={wrapperClass}>
          <RefreshCw className={`${iconClass} text-emerald-400`} />
        </div>
      );
    case "Communication Skills":
      return (
        <div className={wrapperClass}>
          <MessageSquare className={`${iconClass} text-indigo-400`} />
        </div>
      );
    default:
      return (
        <div className={`w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-300 ${isDarkMode ? 'bg-white/[0.02] border-white/5' : 'bg-slate-100 border-slate-200'}`}>
          <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover/item:bg-primary transition-colors" />
        </div>
      );
  }
};

const Skills = ({ isDarkMode = true }: { isDarkMode?: boolean }) => {
  const skillGroups = [
    {
      title: "Programming",
      icon: <Code2 className="text-primary" />,
      skills: ["Python", "Java", "C", "JavaScript"],
      bg: "bg-primary/5"
    },
    {
      title: "Frontend",
      icon: <Monitor className="text-secondary" />,
      skills: ["React", "HTML", "CSS"],
      bg: "bg-secondary/5"
    },
    {
      title: "Tools",
      icon: <GitBranch className="text-blue-400" />,
      skills: ["Git","Github", "VS Code", "Figma"],
      bg: "bg-blue-400/5"
    },
    {
      title: "Soft Skills",
      icon: <UserCheck className="text-emerald-400" />,
      skills: ["Team Collaboration", "Problem Solving", "Adaptability", "Communication Skills"],
      bg: "bg-emerald-400/5"
    }
  ]

  return (
    <section id="skills" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <span className="text-[10px] text-primary uppercase tracking-[0.5em] font-black block mb-4">DESIGN • DEVELOP • CREATE</span>
          <h2 className={`text-5xl md:text-6xl font-black font-display tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>The Tech Stack</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className={`glass p-10 rounded-[2.5rem] relative group overflow-hidden ${
                isDarkMode 
                  ? "border border-white/5" 
                  : "border border-slate-200/80 shadow-md shadow-slate-100/50 hover:shadow-xl hover:shadow-slate-200/50"
              }`}
            >
              {/* Animated Background Highlight */}
              <div className={`absolute inset-0 ${group.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 flex items-center justify-center glass rounded-3xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  {group.icon}
                </div>
                <h3 className={`text-xs uppercase tracking-[0.2em] mb-8 font-black ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{group.title}</h3>
                <ul className="space-y-4">
                  {group.skills.map(skill => (
                    <li key={skill} className={`text-sm md:text-base font-semibold flex items-center gap-3.5 group/item transition-all duration-300 ${
                      isDarkMode ? "text-gray-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
                    }`}>
                      {getSkillIcon(skill, isDarkMode)}
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
