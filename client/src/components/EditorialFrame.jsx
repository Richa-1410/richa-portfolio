export function TopBar({ label = "CREATIVE PORTFOLIO", date = "DEC 2026" }) {
  return (
    <header className="w-full flex items-center justify-between text-[11px] sm:text-xs tracking-[0.2em] uppercase text-editorial-muted px-6 sm:px-12 pt-6 z-20">
      <span>{label}</span>
      <nav className="hidden md:flex items-center gap-8">
        <a href="#about" className="hover:text-editorial-white transition-colors">About</a>
        <a href="#education" className="hover:text-editorial-white transition-colors">Education</a>
        <a href="#projects" className="hover:text-editorial-white transition-colors">Projects</a>
        <a href="#contact" className="hover:text-editorial-white transition-colors">Contact</a>
      </nav>
      <span>{date}</span>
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
          className="hover:text-editorial-white transition-colors"
        >
          github.com/Richa-1410
        </a>
        <span>@richakumariverma</span>
      </div>
      <span>Frontend Developer • India</span>
    </footer>
  );
}