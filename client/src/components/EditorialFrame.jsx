export function TopBar({ theme, toggleTheme }) {
  return (
    <header className="w-full flex items-center justify-between text-[11px] sm:text-xs tracking-[0.2em] uppercase text-editorial-muted px-6 sm:px-12 pt-6 z-20">
      {/* Left spacer to keep nav centered on desktop */}
      <div className="hidden md:block w-10" />

      <nav className="flex items-center gap-5 sm:gap-8 font-medium">
        <a href="#about" className="hover:text-editorial-red transition-colors">About</a>
        <a href="#education" className="hover:text-editorial-red transition-colors">Education</a>
        <a href="#skills" className="hover:text-editorial-red transition-colors">Skills</a>
        <a href="#projects" className="hover:text-editorial-red transition-colors">Projects</a>
        <a href="#contact" className="hover:text-editorial-red transition-colors">Contact</a>
      </nav>

      {/* Professional Minimal Sun / Moon Toggle Button */}
      <button
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className="w-9 h-9 flex items-center justify-center rounded-full border border-editorial-border/25 bg-editorial-surface/70 text-editorial-text hover:border-editorial-red hover:text-editorial-red transition-all duration-200"
      >
        {theme === "dark" ? (
          /* Crisp Minimal Sun Icon */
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
          /* Crisp Minimal Moon Icon */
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
    </header>
  );
}

export function BottomBar() {
  return (
    <footer className="w-full flex flex-wrap items-center justify-between gap-4 text-[11px] sm:text-xs font-medium text-editorial-muted px-6 sm:px-12 pb-6 z-20">
      <div className="flex items-center gap-6">
        <a
          href="https://github.com/Richa-1410"
          target="_blank"
          rel="noreferrer"
          className="hover:text-editorial-red transition-colors"
        >
          github.com/Richa-1410
        </a>
        <a
          href="mailto:richakumariverma6161@gmail.com"
          className="hover:text-editorial-red transition-colors"
        >
          richakumariverma6161@gmail.com
        </a>
      </div>
      <span>Frontend Developer • India</span>
    </footer>
  );
}