import React, { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { MapPin, Phone, Mail, Github, Linkedin, Send, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react"
import emailjs from "@emailjs/browser"

const Contact = ({ isDarkMode = true }: { isDarkMode?: boolean }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error")
      setErrorMessage("Please fill out all fields before sending.")
      return
    }

    setStatus("submitting")
    try {
      await emailjs.send(
        "service_0i92naf",
        "template_vrh4alh",
        {
          name: formData.name,
          email: formData.email,
          subject: "Portfolio Contact Form Message",
          message: formData.message,
        },
        "B0bhiKyN0VhRU7ZeL"
      )
      setStatus("success")
      setFormData({ name: "", email: "", message: "" })
    } catch (err: any) {
      console.error("EmailJS Error:", err)
      setStatus("error")
      setErrorMessage(err?.text || "An unexpected error occurred. Please try again.")
    }
  }

  const contactInfo = [
    {
      label: "Location",
      value: "Hyderabad, India",
      icon: <MapPin size={20} className="text-primary" />
    },
    {
      label: "Phone",
      value: "+91 63098 48434",
      icon: <Phone size={20} className="text-secondary" />
    },
    {
      label: "Email",
      value: "vrishwithreddy@gmail.com",
      icon: <Mail size={20} className="text-primary" />
    }
  ]

  return (
    <section id="contact" className="py-32 px-6 relative">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.03),transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-[10px] text-primary uppercase tracking-[0.5em] font-black block mb-4">Get In Touch</span>
            <h2 className={`text-6xl md:text-7xl font-black font-display tracking-tighter mb-12 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Let's connect & <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">build something</span>.
            </h2>

            <div className="space-y-10 mb-16">
              {contactInfo.map(info => (
                <motion.div 
                  key={info.label} 
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-8 group"
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${
                    isDarkMode ? 'glass group-hover:border-primary/50' : 'bg-slate-100 border border-slate-200 group-hover:border-primary/50'
                  }`}>
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black mb-1">{info.label}</div>
                    <div className={`text-sm md:text-lg font-bold group-hover:text-primary transition-colors ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{info.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex space-x-8">
              <motion.a 
                href="https://www.linkedin.com/in/rishwith-reddy-vudem/" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: "#6366F1" }}
                className={`flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] font-black transition-colors ${
                  isDarkMode ? 'text-white hover:text-primary' : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </motion.a>
              <motion.a 
                href="https://github.com/rishwith08" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: "#6366F1" }}
                className={`flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] font-black transition-colors ${
                  isDarkMode ? 'text-white hover:text-primary' : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                <Github size={16} />
                <span>GitHub</span>
              </motion.a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`glass p-6 xs:p-10 md:p-12 rounded-[2rem] sm:rounded-[3rem] relative overflow-hidden group ${
              isDarkMode ? '' : 'border border-slate-200 shadow-md shadow-slate-100/50'
            }`}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-primary/10 transition-colors" />
            
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black ml-4">Full Name</label>
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe" 
                  required
                  className={`w-full rounded-2xl px-6 sm:px-8 py-4 sm:py-5 text-sm outline-none transition-all ${
                    isDarkMode 
                      ? 'glass bg-transparent focus:border-primary/50 placeholder:text-gray-600 text-white' 
                      : 'bg-slate-100/80 border border-slate-200 focus:border-primary/80 focus:bg-white placeholder:text-slate-400 text-slate-900'
                  }`}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black ml-4">Email Address</label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com" 
                  required
                  className={`w-full rounded-2xl px-6 sm:px-8 py-4 sm:py-5 text-sm outline-none transition-all ${
                    isDarkMode 
                      ? 'glass bg-transparent focus:border-primary/50 placeholder:text-gray-600 text-white' 
                      : 'bg-slate-100/80 border border-slate-200 focus:border-primary/80 focus:bg-white placeholder:text-slate-400 text-slate-900'
                  }`}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black ml-4">Your Message</label>
                <textarea 
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..." 
                  required
                  className={`w-full rounded-2xl px-6 sm:px-8 py-4 sm:py-5 text-sm outline-none transition-all resize-none ${
                    isDarkMode 
                      ? 'glass bg-transparent focus:border-primary/50 placeholder:text-gray-600 text-white' 
                      : 'bg-slate-100/80 border border-slate-200 focus:border-primary/80 focus:bg-white placeholder:text-slate-400 text-slate-900'
                  }`}
                />
              </div>

              {/* Status Notifications */}
              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0, y: 10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-3"
                  >
                    <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                    <span>Your message has been sent successfully! I will get back to you soon.</span>
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0, y: 10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-3"
                  >
                    <AlertTriangle size={16} className="text-rose-400 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={status === "submitting"}
                whileHover={{ scale: status === "submitting" ? 1 : 1.02 }}
                whileTap={{ scale: status === "submitting" ? 1 : 0.98 }}
                className={`w-full py-4 sm:py-5 bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center space-x-3 group cursor-pointer ${
                  status === "submitting" ? "opacity-75 cursor-not-allowed" : ""
                }`}
              >
                {status === "submitting" ? (
                  <>
                    <span>Sending...</span>
                    <Loader2 size={14} className="animate-spin" />
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
