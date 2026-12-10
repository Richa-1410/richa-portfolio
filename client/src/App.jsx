import { useEffect, useState } from "react";
import Hero from "./components/Hero";

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <main className="bg-editorial-bg text-editorial-text font-sans transition-colors duration-300">
      <Hero theme={theme} toggleTheme={toggleTheme} />
    </main>
  );
}