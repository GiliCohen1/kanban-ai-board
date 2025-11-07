import { useTheme } from "../context/ThemeContext";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      onClick={toggleTheme}
      title="Toggle theme"
    >
      {theme === "light" ? "🌙" : "☀️"}
    </motion.button>
  );
}
