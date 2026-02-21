import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Download,
  ExternalLink,
  Sparkles,
  Briefcase,
  Zap,
  ArrowLeft,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import profileImg from "@/assets/profile.png";

const roles = [
  "AI Developer 🤖",
  "Data Scientist 📊",
  "ML Engineer 🧠",
  "Full Stack Dev 🌐",
];

function AnimatedRole() {
  const [index, setIndex] = useState(0);

  return (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="animated-gradient-text font-bold cursor-pointer"
      onClick={() => setIndex((i) => (i + 1) % roles.length)}
    >
      {roles[index]}
    </motion.span>
  );
}

function Blob({ className }: { className: string }) {
  return (
    <div
      className={`absolute rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 dark:opacity-20 ${className}`}
    />
  );
}

const Animated = () => {
  const navigate = useNavigate();
  const { data: d, isLoading, error } = usePortfolioData();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (error || !d) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">Error loading portfolio</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg">
            Reload
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 glass border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all mr-4"
          >
            <ArrowLeft size={14} />
            Back
          </button>
          <div className="flex items-center gap-2">
            {[
              { id: "professional", label: "Pro", icon: Briefcase, active: false },
              { id: "minimalist", label: "Min", icon: Sparkles, active: false },
              { id: "animated", label: "Anim", icon: Zap, active: true },
            ].map(({ id, label, icon: Icon, active }) => (
              <button
                key={id}
                onClick={() => navigate(`/${id}`)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? "animated-gradient-bg text-white"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                <Icon size={12} />
                {label}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex gap-6">
            {["Hero", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-muted-foreground hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-cyan-400 transition-all"
              >
                {item}
              </a>
            ))}
          </div>
          <ThemeToggle variant="animated" />
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Blobs */}
        <Blob className="w-96 h-96 bg-purple-500 top-10 left-10 blob" />
        <Blob className="w-80 h-80 bg-cyan-500 top-20 right-20 blob blob-delay-2" />
        <Blob className="w-72 h-72 bg-pink-500 bottom-20 left-1/2 blob blob-delay-4" />

        <motion.div style={{ y }} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="mx-auto w-36 h-36 rounded-full overflow-hidden mb-8 ring-4 ring-purple-500/40 ring-offset-4 ring-offset-background float"
          >
            <img src={d.profile_photo_url || profileImg} alt={d.name} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles size={16} className="text-yellow-400" />
              <span className="text-sm text-muted-foreground tracking-widest uppercase">Welcome to my world</span>
              <Sparkles size={16} className="text-yellow-400" />
            </div>

            <h1 className="text-5xl sm:text-7xl font-black mb-4 leading-none">
              <span className="animated-gradient-text">{d.name.split(" ")[0]}</span>
              <span className="text-foreground"> {d.name.split(" ").slice(1).join(" ")}</span>
            </h1>

            <p className="text-xl sm:text-2xl text-muted-foreground mb-2">
              I'm a <AnimatedRole />
            </p>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-sm leading-relaxed">
              {d.role} — building the future with AI & creativity
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3 rounded-full animated-gradient-bg text-white font-semibold text-sm shadow-xl pulse-glow"
              >
                Let's Connect 🚀
              </motion.a>
              <motion.a
                href={d.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3 rounded-full glass border border-purple-500/30 font-semibold text-sm text-foreground hover:border-purple-400/60 transition-colors"
              >
                <Download size={14} className="inline mr-2" />
                Download CV
              </motion.a>
            </div>

            <div className="flex justify-center gap-4 mt-6">
              {[
                { icon: Github, href: d.github },
                { icon: Linkedin, href: d.linkedin },
                { icon: Mail, href: `mailto:${d.email}` },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="w-10 h-10 rounded-full glass border border-purple-500/20 flex items-center justify-center text-muted-foreground hover:text-purple-400 transition-colors"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-5 h-8 rounded-full border-2 border-purple-400/50 flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full animated-gradient-bg" />
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <GlowHeading>About Me</GlowHeading>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 border border-purple-500/20 mt-6"
          >
            <p className="text-muted-foreground leading-relaxed text-lg">{d.about}</p>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <GlowHeading>Skills</GlowHeading>
          <div className="grid sm:grid-cols-2 gap-8 mt-8">
            {[
              { title: "Languages", skills: d.skills.languages, color: "from-purple-500 to-blue-500" },
              { title: "Technologies", skills: d.skills.technologies, color: "from-cyan-500 to-pink-500" },
            ].map(({ title, skills, color }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: title === "Languages" ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 border border-purple-500/20"
              >
                <h3 className="font-bold text-sm mb-5 animated-gradient-text">{title}</h3>
                <div className="space-y-4">
                  {skills.map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-foreground">{s.name}</span>
                        <span className="text-muted-foreground text-xs">{s.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <GlowHeading>Certificates</GlowHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {d.certificates.map((cert, i) => (
              <motion.a
                key={i}
                href={cert.certificate_url}
                target="_blank"
                rel="noopener noreferrer"
                custom={i}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`glass rounded-2xl p-6 border border-purple-500/20 bg-gradient-to-br ${cert.color} bg-opacity-5 text-center cursor-pointer`}
              >
                <div className="text-4xl mb-3">{cert.icon}</div>
                <p className="font-semibold text-sm text-foreground">{cert.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{cert.issuer}</p>
                <div className={`mt-3 text-xs font-bold bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                  {cert.date}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <GlowHeading>Projects</GlowHeading>
          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            {d.projects.map((proj, i) => (
              <motion.a
                key={i}
                href={proj.project_url || proj.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                custom={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="glass rounded-2xl p-6 border border-purple-500/20 group relative overflow-hidden"
              >
                {/* Glow bg */}
                <div className={`absolute inset-0 bg-gradient-to-br ${proj.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${proj.color} flex items-center justify-center text-2xl shadow-lg`}>
                      {proj.icon}
                    </div>
                    <motion.span
                      whileHover={{ rotate: 45 }}
                      className="text-muted-foreground hover:text-purple-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                    </motion.span>
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{proj.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{proj.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 pb-32">
        <div className="max-w-4xl mx-auto">
          <GlowHeading>Get In Touch</GlowHeading>

          <div className="grid sm:grid-cols-2 gap-8 mt-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 border border-purple-500/20"
            >
              <h3 className="text-xl font-bold mb-4 animated-gradient-text">Let's Build Something Amazing 🚀</h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                Open for internships, collaborations, and exciting AI projects. Let's connect!
              </p>
              <div className="space-y-3">
                {[
                  { icon: Mail, label: d.email, href: `mailto:${d.email}` },
                  { icon: Github, label: "GitHub Profile", href: d.github },
                  { icon: Linkedin, label: "LinkedIn Profile", href: d.linkedin },
                ].map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-purple-400 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                      <Icon size={14} />
                    </div>
                    {label}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 border border-purple-500/20"
            >
              <AnimatedContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

function GlowHeading({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl sm:text-4xl font-black animated-gradient-text mb-2"
    >
      {children}
    </motion.h2>
  );
}

function AnimatedContactForm() {
  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      {["Name", "Email"].map((field) => (
        <input
          key={field}
          type={field === "Email" ? "email" : "text"}
          placeholder={field}
          className="w-full bg-transparent border border-purple-500/30 rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition-all"
        />
      ))}
      <textarea
        rows={4}
        placeholder="Message"
        className="w-full bg-transparent border border-purple-500/30 rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition-all resize-none"
      />
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full animated-gradient-bg text-white py-3 rounded-xl text-sm font-semibold shadow-lg hover:shadow-purple-500/30 transition-shadow"
      >
        Send Message ✨
      </motion.button>
    </form>
  );
}

export default Animated;
