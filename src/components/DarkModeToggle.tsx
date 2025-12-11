import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';

interface DarkModeToggleProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export function DarkModeToggle({ darkMode, setDarkMode }: DarkModeToggleProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      onClick={() => setDarkMode(!darkMode)}
      className="fixed top-8 right-8 z-50 p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
      aria-label="Toggle dark mode"
    >
      <div className="relative w-6 h-6">
        <motion.div
          initial={false}
          animate={{
            scale: darkMode ? 0 : 1,
            rotate: darkMode ? 90 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <Moon className="w-6 h-6 text-neutral-900" />
        </motion.div>
        <motion.div
          initial={false}
          animate={{
            scale: darkMode ? 1 : 0,
            rotate: darkMode ? 0 : -90,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <Sun className="w-6 h-6 text-yellow-500" />
        </motion.div>
      </div>
    </motion.button>
  );
}
