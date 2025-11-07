import ThemeToggle from "./ThemeToggle";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      className="flex justify-between items-center mb-6"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <h1 className="text-2xl font-semibold">AI Kanban Board</h1>
      <ThemeToggle />
    </motion.header>
  );
}
