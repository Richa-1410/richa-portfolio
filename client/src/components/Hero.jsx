import { useState } from "react";
import { TopBar, BottomBar } from "./EditorialFrame";

export default function Hero({ theme, toggleTheme }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;
    setOffset({ x, y });
  };

  const isLight = theme === "light";

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full hero-motion-bg flex flex-col justify-between overflow-hidden transition-colors duration-300"
    >
      <TopBar theme={theme} toggleTheme={toggleTheme} />

      {/* Center Stage: Giant Red Name + Waist Red Glow + Overlapping Cutout */}
      <div className="relative flex-1 flex items-start justify-center pt-24 sm:pt-28 w-full select-none px-4">
        <h1
          style={{
            transform: `translate3d(${-offset.x}px, ${-offset.y}px, 0)`,
          }}
          className="font-display text-editorial-red uppercase text-center flex flex-col gap-4 sm:gap-6 leading-[0.9] tracking-tight text-[15vw] sm:text-[14vw] transition-transform duration-200 ease-out z-0"
        >
          <span>RICHA KUMARI</span>
          <span>VERMA</span>
        </h1>

        {/* Waist-Level Radial Red Glow Behind Portrait */}
        <div
          style={{
            transform: `translate3d(${offset.x * 0.4}px, ${offset.y * 0.2}px, 0)`,
          }}
          className="hero-photo-glow absolute -bottom-10 sm:-bottom-14 z-[5] w-[320px] h-[200px] sm:w-[460px] sm:h-[250px] rounded-full blur-3xl pointer-events-none transition-transform duration-200 ease-out"
        />

        {/* Overlapping Portrait Cutout */}
        <div
          style={{
            transform: `translate3d(${offset.x * 0.7}px, ${offset.y * 0.4}px, 0)`,
          }}
          className="absolute bottom-0 z-10 h-[62vh] sm:h-[74vh] flex items-end justify-center pointer-events-none transition-transform duration-200 ease-out"
        >
          {!imgError ? (
            <img
              src="/hero-portrait.png"
              alt="Richa Kumari Verma"
              onError={() => setImgError(true)}
              className="h-full w-auto object-contain contrast-110 drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]"
            />
          ) : (
            <div className="h-[52vh] w-[260px] sm:w-[320px] border border-editorial-border/15 bg-editorial-surface/80 backdrop-blur-sm flex flex-col items-center justify-center text-center px-6 mb-4">
              <span className="font-display text-2xl tracking-wider text-editorial-text">
                YOUR PHOTO HERE
              </span>
              <span className="text-xs text-editorial-muted mt-2">
                Transparent PNG ko <code className="text-editorial-red">client/public/hero-portrait.png</code> par save karo
              </span>
            </div>
          )}
        </div>

        {/* Mobile-only bottom scrim so Hero bio remains legible over portrait */}
        <div
          aria-hidden="true"
          className={`sm:hidden pointer-events-none absolute inset-x-0 bottom-0 h-44 z-[15] ${
            isLight
              ? "bg-gradient-to-t from-[#F3ECE1]/95 via-[#F3ECE1]/70 to-transparent"
              : "bg-gradient-to-t from-black/85 via-black/50 to-transparent"
          }`}
        />

        {/* Bottom-Left Editorial Bio Blurb */}
        <div className="absolute left-6 sm:left-12 bottom-6 sm:bottom-10 max-w-xs z-20 border-l-2 border-editorial-red pl-3.5">
          <p
            className={`font-serif italic text-base sm:text-lg tracking-wide mb-1 ${
              isLight ? "text-[#111111] font-bold" : "text-[#F4F4F2] font-medium"
            }`}
          >
            Richa Kumari Verma
          </p>
          <p
            className={`font-grotesk text-xs sm:text-[13px] leading-relaxed ${
              isLight
                ? "text-[#111111] font-semibold"
                : "text-[#F4F4F2]/80 font-light"
            }`}
          >
            Tech enthusiast &amp; Frontend Developer crafting clean, interactive web
            experiences with React, JavaScript, HTML, CSS, and exploring Node.js &amp;
            MongoDB.
          </p>
        </div>
      </div>

      <BottomBar />
    </section>
  );
}