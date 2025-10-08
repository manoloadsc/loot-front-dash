import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { useState, useEffect } from "react";

interface ModeToggleProps {
  className?: string;
}

export function ModeToggle({ className }: ModeToggleProps) {
  const { setTheme } = useTheme();
  const [themeState, setThemeState] = useState<"light" | "dark">("light");

  // Sincroniza o tema inicial com o valor do contexto
  useEffect(() => {
    const initialTheme = document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
    setThemeState(initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = themeState === "light" ? "dark" : "light";
    setThemeState(newTheme); // atualiza o estado interno do botão
    setTheme(newTheme); // aplica o tema global
  };

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      size="sm"
      className={`p-0 hover:bg-transparent focus:outline-none ${className}`}
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 lg:text-white" />
    </Button>
  );
}
