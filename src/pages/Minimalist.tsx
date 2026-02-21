import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Download,
  ExternalLink,
  Briefcase,
  Sparkles,
  Zap,
  ArrowLeft,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import profileImg from "@/assets/profile.png";

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Minimalist = () => {
  const navigate = useNavigate();
  const { data: d, isLoading, error } = usePortfolioData();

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
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/30">
        <div className="max-w-5xl mx-auto px-8 py-5 flex items-center justify-between">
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
              { id: "minimalist", label: "Min", icon: Sparkles, active: true },
              { id: "animated", label: "Anim", icon: Zap, active: false },
            ].map(({ id, label, icon: Icon, active }) => (
              <button
                key={id}
                onClick={() => navigate(`/${id}`)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon size={12} />
                {label}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex gap-8 text-xs tracking-widest uppercase text-muted-foreground">
            {["Work", "Skills", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-foreground transition-colors">
                {item}
              </a>
            ))}
          </div>
          <ThemeToggle variant="glass" />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-8">
        {/* Hero */}
        <section className="py-24 sm:py-32 flex flex-col sm:flex-row items-center gap-16 sm:gap-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="shrink-0"
          >
            <div className="w-36 h-36 rounded-full overflow-hidden ring-1 ring-border shadow-sm">
              <img src={d.profile_photo_url || profileImg} alt={d.name} className="w-full h-full object-cover" />
            </div>
          </motion.div>

          <div className="space-y-5">
            <motion.p
              custom={0}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="text-xs tracking-[0.3em] uppercase text-muted-foreground"
            >
              AI & Data Science
            </motion.p>
            <motion.h1
              custom={1}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="text-5xl sm:text-6xl font-bold tracking-tight leading-none"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {d.name.split(" ")[0]}
              <br />
              <span className="text-muted-foreground/60">{d.name.split(" ").slice(1).join(" ")}</span>
            </motion.h1>
            <motion.p
              custom={2}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="text-muted-foreground max-w-md leading-relaxed"
            >
              {d.role}
            </motion.p>
            <motion.div
              custom={3}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-4 pt-2"
            >
              <a
                href={`mailto:${d.email}`}
                className="text-xs tracking-widest uppercase text-foreground border-b border-foreground pb-0.5 hover:text-muted-foreground hover:border-muted-foreground transition-colors"
              >
                Contact
              </a>
              <span className="w-px h-4 bg-border" />
              <a
                href={d.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                <Download size={12} /> Resume
              </a>
              <a href={d.github} className="text-muted-foreground hover:text-foreground transition-colors">
                <Github size={16} />
              </a>
              <a href={d.linkedin} className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin size={16} />
              </a>
            </motion.div>
          </div>
        </section>

        <div className="h-px bg-border/40" />

        {/* About */}
        <section className="py-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-xl sm:text-2xl font-light leading-relaxed text-foreground/80 max-w-3xl"
          >
            {d.about}
          </motion.p>
        </section>

        <div className="h-px bg-border/40" />

        {/* Skills */}
        <section id="skills" className="py-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12"
          >
            Expertise
          </motion.p>
          <div className="grid sm:grid-cols-2 gap-12">
            {[
              { title: "Languages", skills: d.skills.languages },
              { title: "Technologies", skills: d.skills.technologies },
            ].map(({ title, skills }) => (
              <div key={title}>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-6">{title}</p>
                <div className="space-y-4">
                  {skills.map((s, i) => (
                    <motion.div
                      key={s.name}
                      custom={i}
                      variants={reveal}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                    >
                      <div className="flex justify-between text-sm mb-1.5">
                        <span>{s.name}</span>
                        <span className="text-muted-foreground text-xs">{s.level}%</span>
                      </div>
                      <div className="h-px bg-border overflow-hidden">
                        <motion.div
                          className="h-full bg-foreground"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="h-px bg-border/40" />

        {/* Certificates */}
        <section className="py-20">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12">Certificates</p>
          <div className="grid sm:grid-cols-2 gap-px bg-border/40">
            {d.certificates.map((cert, i) => (
              <motion.a
                key={i}
                href={cert.certificate_url}
                target="_blank"
                rel="noopener noreferrer"
                custom={i}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-background p-8 hover:bg-muted/30 transition-colors group"
              >
                <span className="text-2xl mb-4 block">{cert.icon}</span>
                <p className="font-medium text-foreground">{cert.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{cert.issuer} · {cert.date}</p>
              </motion.a>
            ))}
          </div>
        </section>

        <div className="h-px bg-border/40" />

        {/* Projects */}
        <section id="work" className="py-20">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12">Selected Work</p>
          <div className="space-y-px bg-border/40 border border-border/40">
            {d.projects.map((proj, i) => (
              <motion.a
                key={i}
                href={proj.project_url || proj.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                custom={i}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-start gap-6 bg-background p-8 hover:bg-muted/20 transition-colors group"
              >
                <span className="text-2xl shrink-0">{proj.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-medium text-foreground">{proj.title}</p>
                    <ExternalLink size={14} className="shrink-0 text-muted-foreground group-hover:text-foreground transition-colors mt-0.5" />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{proj.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="text-xs text-muted-foreground">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        <div className="h-px bg-border/40" />

        {/* Contact */}
        <section id="contact" className="py-20 pb-32">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12">Get In Touch</p>
          <div className="grid sm:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Let's work<br />together.</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                I'm currently open to internships, collaborations, and exciting AI projects.
              </p>
              <div className="flex gap-4">
                <a href={d.github} className="text-muted-foreground hover:text-foreground transition-colors"><Github size={18} /></a>
                <a href={d.linkedin} className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin size={18} /></a>
                <a href={`mailto:${d.email}`} className="text-muted-foreground hover:text-foreground transition-colors"><Mail size={18} /></a>
              </div>
            </div>
            <MinimalContactForm />
          </div>
        </section>
      </main>
    </div>
  );
};

function MinimalContactForm() {
  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      {["Name", "Email"].map((field) => (
        <div key={field} className="border-b border-border pb-2">
          <input
            type={field === "Email" ? "email" : "text"}
            placeholder={field}
            className="w-full bg-transparent text-sm text-foreground placeholder-muted-foreground focus:outline-none"
          />
        </div>
      ))}
      <div className="border-b border-border pb-2">
        <textarea
          rows={3}
          placeholder="Message"
          className="w-full bg-transparent text-sm text-foreground placeholder-muted-foreground focus:outline-none resize-none"
        />
      </div>
      <button
        type="submit"
        className="text-xs tracking-widest uppercase text-foreground border-b border-foreground pb-0.5 hover:text-muted-foreground hover:border-muted-foreground transition-colors"
      >
        Send →
      </button>
    </form>
  );
}

export default Minimalist;
