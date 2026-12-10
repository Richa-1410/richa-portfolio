import { useState } from "react";
import { TopBar, BottomBar } from "./EditorialFrame";

export default function Hero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;
    setOffset({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full bg-editorial-black hero-motion-bg flex flex-col justify-between overflow-hidden"
    >
      <TopBar label="CREATIVE PORTFOLIO" date="DEC 2026" />

      {/* Center Stage: Giant Red Name + Overlapping Cutout */}
        {/* Center Stage: Giant Red Name + Overlapping Cutout */}
      <div className="relative flex-1 flex items-start justify-center pt-2 sm:pt-4 w-full select-none px-4">
        <h1
          style={{
            transform: `translate3d(${-offset.x}px, ${-offset.y}px, 0)`,
          }}
          className="font-display text-editorial-red uppercase text-center flex flex-col gap-4 sm:gap-6 leading-[0.9] tracking-tight text-[15vw] sm:text-[14vw] transition-transform duration-200 ease-out z-0"
        >
          <span>RICHA KUMARI</span>
          <span>VERMA</span>
        </h1>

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
              className="h-full w-auto object-contain contrast-110 drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
            />
          ) : (
            <div className="h-[52vh] w-[260px] sm:w-[320px] border border-white/15 bg-neutral-900/80 backdrop-blur-sm flex flex-col items-center justify-center text-center px-6 mb-4">
              <span className="font-display text-2xl tracking-wider text-editorial-white">
                YOUR PHOTO HERE
              </span>
              <span className="text-xs text-editorial-muted mt-2">
                Transparent PNG ko <code className="text-editorial-red">client/public/hero-portrait.png</code> par save karo
              </span>
            </div>
          )}
        </div>

        {/* Bottom-Left Editorial Bio Blurb (Updated Font Style) */}
        <div className="absolute left-6 sm:left-12 bottom-6 sm:bottom-10 max-w-xs z-20 border-l-2 border-editorial-red pl-3.5">
          <p className="font-serif italic text-base sm:text-lg text-editorial-white tracking-wide mb-1">
            Richa Kumari Verma
          </p>
          <p className="font-grotesk text-xs sm:text-[13px] leading-relaxed text-editorial-white/75 font-light">
            Tech enthusiast &amp; Frontend Developer crafting clean, interactive web
            experiences with React, JavaScript, HTML, CSS, and exploring Node.js &amp; MongoDB.
          </p>
        </div>
      </div>

      <BottomBar />
    </section>
  );
}