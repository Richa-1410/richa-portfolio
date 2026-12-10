export function TopBar({ theme, toggleTheme }) {
  return (
    <header className="w-full flex items-center justify-between text-[11px] sm:text-xs tracking-[0.2em] uppercase text-editorial-muted px-6 sm:px-12 pt-6 z-20">
      {/* Left spacer to keep nav centered on desktop */}
      <div className="hidden md:block w-24" />

      <nav className="flex items-center gap-5 sm:gap-8">
        <a href="#skills" className="hover:text-editorial-text transition-colors">Skills</a>
        <a href="#about" className="hover:text-editorial-text transition-colors">About</a>
        <a href="#education" className="hover:text-editorial-text transition-colors">Education</a>
        <a href="#projects" className="hover:text-editorial-text transition-colors">Projects</a>
        <a href="#contact" className="hover:text-editorial-text transition-colors">Contact</a>
      </nav>

      {/* Dark / Light Editorial Toggle */}
      <button
        onClick={toggleTheme}
        aria-label="Toggle color theme"
        className="flex items-center gap-2 border border-editorial-border/20 bg-editorial-surface/60 px-3 py-1.5 text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-editorial-text hover:border-editorial-red transition-colors"
      >
        <span
          className={`h-2 w-2 rounded-full transition-colors ${
            theme === "dark" ? "bg-editorial-red" : "bg-editorial-text"
          }`}
        />
        <span>{theme === "dark" ? "Light" : "Dark"}</span>
      </button>
    </header>
  );
}

export function BottomBar() {
  return (
    <footer className="w-full flex flex-wrap items-center justify-between gap-4 text-[11px] sm:text-xs text-editorial-muted px-6 sm:px-12 pb-6 z-20">
      <div className="flex items-center gap-6">
        <a
          href="https://github.com/Richa-1410"
          target="_blank"
          rel="noreferrer"
          className="hover:text-editorial-text transition-colors"
        >
          github.com/Richa-1410
        </a>
        <span>richakumariverma6161@gmail.com</span>
      </div>
      <span>Frontend Developer • India</span>
    </footer>
  );
}