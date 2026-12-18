
import React, {
    createContext,
    useContext,
    useEffect,
    useState,
  } from "react";
  
  const ThemeContext = createContext(null);
  
  const STORAGE_KEY = "singlepoint-theme";
  
  const getInitialTheme = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
  
    return ["light", "dark", "system"].includes(saved)
      ? saved
      : "system";
  };
  
  export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(getInitialTheme);
  
    useEffect(() => {
      const media = window.matchMedia(
        "(prefers-color-scheme: dark)"
      );
  
      const applyTheme = () => {
        const isDark =
          theme === "dark" ||
          (theme === "system" && media.matches);
  
        document.documentElement.classList.toggle(
          "dark",
          isDark
        );
  
        document.documentElement.dataset.theme =
          isDark ? "dark" : "light";
  
        document.documentElement.style.colorScheme =
          isDark ? "dark" : "light";
      };
  
      applyTheme();
  
      media.addEventListener("change", applyTheme);
  
      localStorage.setItem(STORAGE_KEY, theme);
  
      return () => {
        media.removeEventListener("change", applyTheme);
      };
    }, [theme]);
  
    return (
      <ThemeContext.Provider value={{ theme, setTheme }}>
        {children}
      </ThemeContext.Provider>
    );
  }
  
  export function useTheme() {
    const context = useContext(ThemeContext);
  
    if (!context) {
      throw new Error(
        "useTheme must be used inside ThemeProvider"
      );
    }
  
    return context;
  }
  