import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { motion } from "framer-motion";

interface ThemeToggleProps {
  variant?: "default" | "glass" | "animated";
}

export function ThemeToggle({ variant = "default" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const trackColor = {
    default: isDark ? "bg-primary" : "bg-muted",
    glass: isDark ? "bg-primary" : "bg-muted",
    animated: isDark ? "bg-purple-600" : "bg-muted",
  }[variant];

  return (
    <div className="flex items-center gap-2">
      <Sun size={13} className="text-muted-foreground" />
      <button
        onClick={toggleTheme}
        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none ${trackColor}`}
      >
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute top-1 w-4 h-4 rounded-full bg-card shadow-md"
          style={{ left: isDark ? "calc(100% - 20px)" : "4px" }}
        />
      </button>
      <Moon size={13} className="text-muted-foreground" />
    </div>
  );
}
