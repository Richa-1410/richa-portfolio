import { useState } from "react";

export function TopBar({ theme, toggleTheme }) {
  const [glint, setGlint] = useState({ x: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setGlint({ x, active: true });
  };

  const navTextColor =
    theme === "dark" ? "text-[#B8B8B8]" : "text-[#4A4A4A]";

  return (
    <header className="fixed top-4 sm:top-5 left-0 right-0 z-50 flex items-center justify-center px-3 sm:px-8 pointer-events-none">
      <div className="w-full max-w-6xl flex items-center justify-between gap-2 sm:gap-4">
        {/* Left spacer to keep glass nav pill centered on desktop */}
        <div className="hidden md:block w-10 shrink-0" />

        {/* Floating Liquid Glass Nav Pill (clips sheen, scrolls links smoothly on mobile) */}
        <nav
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setGlint((prev) => ({ ...prev, active: false }))}
          className={`liquid-glass pointer-events-auto relative min-w-0 max-w-full overflow-hidden rounded-full transition-all duration-300 ${navTextColor}`}
        >
          {/* Subtle cursor-tracking liquid sheen */}
          <span
            aria-hidden="true"
            style={{
              background: `radial-gradient(120px circle at ${glint.x}% 50%, rgba(255,255,255,${
                theme === "dark" ? "0.18" : "0.55"
              }), transparent 70%)`,
              opacity: glint.active ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />

          {/* Horizontally scrollable links container for mobile */}
          <div className="relative z-10 flex items-center gap-2.5 sm:gap-7 px-3 sm:px-7 py-2.5 overflow-x-auto no-scrollbar text-[9.5px] sm:text-xs tracking-[0.08em] sm:tracking-[0.18em] uppercase font-medium">
            <a
              href="#about"
              className="shrink-0 whitespace-nowrap hover:text-editorial-red transition-colors"
            >
              About
            </a>
            <a
              href="#education"
              className="shrink-0 whitespace-nowrap hover:text-editorial-red transition-colors"
            >
              Education
            </a>
            <a
              href="#skills"
              className="shrink-0 whitespace-nowrap hover:text-editorial-red transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="shrink-0 whitespace-nowrap hover:text-editorial-red transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="shrink-0 whitespace-nowrap hover:text-editorial-red transition-colors"
            >
              Contact
            </a>
          </div>
        </nav>

        {/* Matching Liquid Glass Sun / Moon Toggle */}
        <button
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className={`liquid-glass pointer-events-auto shrink-0 w-10 h-10 flex items-center justify-center rounded-full hover:text-editorial-red hover:scale-105 transition-all duration-200 ${navTextColor}`}
        >
          {theme === "dark" ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[18px] h-[18px]"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[17px] h-[17px]"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

export function BottomBar() {
  return (
    <footer className="w-full flex flex-wrap items-center justify-between gap-4 text-[11px] sm:text-xs font-medium text-editorial-muted px-6 sm:px-12 pb-6 z-20">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <a
          href="https://github.com/Richa-1410"
          target="_blank"
          rel="noreferrer"
          className="hover:text-editorial-red transition-colors"
        >
          github.com/Richa-1410
        </a>
        <a
          href="mailto:richaverma6161@gmail.com"
          className="hover:text-editorial-red transition-colors"
        >
          richaverma6161@gmail.com
        </a>
      </div>
      <span>Frontend Developer • India</span>
    </footer>
  );
}