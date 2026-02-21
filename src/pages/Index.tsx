import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Briefcase, Sparkles, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const styles = [
  {
    id: "professional",
    label: "Professional",
    icon: Briefcase,
    description: "Clean & Corporate",
    gradient: "from-blue-600 to-blue-800",
    glow: "rgba(37, 99, 235, 0.4)",
    bg: "bg-blue-600",
  },
  {
    id: "minimalist",
    label: "Minimalist",
    icon: Sparkles,
    description: "Elegant & Refined",
    gradient: "from-slate-500 to-slate-700",
    glow: "rgba(100, 116, 139, 0.4)",
    bg: "bg-slate-600",
  },
  {
    id: "animated",
    label: "Animated",
    icon: Zap,
    description: "Vibrant & Futuristic",
    gradient: "from-purple-600 via-pink-500 to-cyan-500",
    glow: "rgba(168, 85, 247, 0.5)",
    bg: "bg-gradient-to-br from-purple-600 to-pink-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      <div className="fixed top-5 right-5 z-50">
        <ThemeToggle variant="glass" />
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/8 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="w-full max-w-2xl mx-auto px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Card */}
        <motion.div
          variants={itemVariants}
          className="glass rounded-3xl px-10 py-8 shadow-2xl border border-border/50"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-7">
            <h1 className="text-2xl font-bold text-foreground leading-tight">
              Select Your <span className="text-gradient">Portfolio Style</span>
            </h1>
          </motion.div>

          {/* Style Circles */}
          <motion.div
            variants={containerVariants}
            className="flex flex-row items-center justify-center gap-8"
          >
            {styles.map((style) => {
              const Icon = style.icon;
              return (
                <motion.button
                  key={style.id}
                  variants={itemVariants}
                  onClick={() => navigate(`/${style.id}`)}
                  className="flex flex-col items-center gap-2.5 group selection-circle"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Circle */}
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${style.gradient} flex items-center justify-center text-white shadow-md group-hover:shadow-xl transition-all duration-300`}
                    style={{ boxShadow: `0 6px 20px ${style.glow}` }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.boxShadow = `0 10px 36px ${style.glow}, 0 0 0 3px ${style.glow}`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.boxShadow = `0 6px 20px ${style.glow}`;
                    }}
                  >
                    <Icon size={16} strokeWidth={1.5} />
                  </div>

                  {/* Label */}
                  <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                    {style.label}
                  </p>
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Index;
