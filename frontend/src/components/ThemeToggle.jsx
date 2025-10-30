import { useTheme } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-gray-300 dark:border-gray-700 hover:scale-110 transition-transform"
            title="Toggle Theme"
        >
            {theme === "dark" ? <Sun className="text-yellow-400" /> : <Moon className="text-gray-700" />}
        </button>
    );
}
