import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Download,
  ExternalLink,
  Award,
  Code2,
  FolderOpen,
  User,
  Phone,
  Briefcase,
  Sparkles,
  Zap,
  ArrowLeft,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import profileImg from "@/assets/profile.png";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Professional = () => {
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
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-card/80 backdrop-blur-md border-b border-border">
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
              { id: "professional", label: "Pro", icon: Briefcase, active: true },
              { id: "minimalist", label: "Min", icon: Sparkles, active: false },
              { id: "animated", label: "Anim", icon: Zap, active: false },
            ].map(({ id, label, icon: Icon, active }) => (
              <button
                key={id}
                onClick={() => navigate(`/${id}`)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon size={12} />
                {label}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex gap-6 text-sm font-medium">
            {["About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <ThemeToggle variant="default" />
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-20">
        {/* Hero */}
        <section className="flex flex-col sm:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="shrink-0"
          >
            <div className="w-40 h-40 rounded-2xl overflow-hidden border-4 border-primary/20 shadow-lg">
              <img src={d.profile_photo_url || profileImg} alt={d.name} className="w-full h-full object-cover" />
            </div>
          </motion.div>
          <div>
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-sm uppercase tracking-widest text-primary font-medium mb-2"
            >
              Hello, I'm
            </motion.p>
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl font-bold text-foreground mb-3"
            >
              {d.name}
            </motion.h1>
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-lg text-muted-foreground mb-6"
            >
              {d.role}
            </motion.p>
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex gap-3 flex-wrap"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition"
              >
                <Mail size={15} /> Contact Me
              </a>
              <a
                href={d.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-muted transition"
              >
                <Download size={15} /> Download CV
              </a>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <section id="about">
          <SectionHeader icon={<User size={20} />} title="About Me" />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-muted-foreground leading-relaxed max-w-3xl mt-4"
          >
            {d.about}
          </motion.p>
        </section>

        {/* Skills */}
        <section id="skills">
          <SectionHeader icon={<Code2 size={20} />} title="Skills" />
          <div className="grid sm:grid-cols-2 gap-8 mt-6">
            <SkillGroup title="Programming Languages" skills={d.skills.languages} />
            <SkillGroup title="Technologies & Tools" skills={d.skills.technologies} />
          </div>
        </section>

        {/* Certificates */}
        <section id="certificates">
          <SectionHeader icon={<Award size={20} />} title="Certificates" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {d.certificates.map((cert, i) => (
              <motion.a
                key={i}
                href={cert.certificate_url}
                target="_blank"
                rel="noopener noreferrer"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card border border-border rounded-xl p-5 card-hover"
              >
                <div className="text-3xl mb-3">{cert.icon}</div>
                <p className="font-semibold text-sm text-foreground">{cert.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{cert.issuer} · {cert.date}</p>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <SectionHeader icon={<FolderOpen size={20} />} title="Projects" />
          <div className="grid sm:grid-cols-2 gap-6 mt-6">
            {d.projects.map((proj, i) => (
              <motion.a
                key={i}
                href={proj.project_url || proj.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card border border-border rounded-xl p-6 card-hover group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${proj.color} flex items-center justify-center text-xl shadow-md`}>
                    {proj.icon}
                  </div>
                  <span className="text-muted-foreground hover:text-primary transition">
                    <ExternalLink size={16} />
                  </span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{proj.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{proj.description}</p>
                <div className="flex flex-wrap gap-2">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pb-12">
          <SectionHeader icon={<Phone size={20} />} title="Contact" />
          <div className="grid sm:grid-cols-2 gap-8 mt-6">
            <div className="space-y-4">
              <p className="text-muted-foreground">Let's connect and build something amazing together.</p>
              <div className="flex flex-col gap-3">
                <a href={`mailto:${d.email}`} className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
                  <Mail size={16} className="text-primary" /> {d.email}
                </a>
                <a href={d.github} className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
                  <Github size={16} className="text-primary" /> GitHub
                </a>
                <a href={d.linkedin} className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
                  <Linkedin size={16} className="text-primary" /> LinkedIn
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
    </div>
  );
};

function SectionHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div className="text-primary">{icon}</div>
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      <div className="flex-1 h-px bg-border ml-2" />
    </div>
  );
}

function SkillGroup({ title, skills }: { title: string; skills: { name: string; level: number }[] }) {
  return (
    <div>
      <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-4">{title}</h3>
      <div className="space-y-3">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-foreground font-medium">{skill.name}</span>
              <span className="text-muted-foreground">{skill.level}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactForm() {
  return (
    <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
      <input
        type="text"
        placeholder="Your Name"
        className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
      />
      <textarea
        rows={4}
        placeholder="Your Message"
        className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition resize-none"
      />
      <button
        type="submit"
        className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition"
      >
        Send Message
      </button>
    </form>
  );
}

export default Professional;
