import { useState } from "react";
import useInView from "../hooks/useInView";

export default function About({ theme }) {
  const [sectionRef, isVisible] = useInView(0.2);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  // 0 = try /about-portrait.png, 1 = fallback /hero-portrait.png, 2 = text box
  const [imgStage, setImgStage] = useState(0);

  const isLight = theme === "light";

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const imgSrc =
    imgStage === 0 ? "/about-portrait.png" : "/hero-portrait.png";

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex items-center px-6 sm:px-12 py-24 sm:py-32 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        {/* Left Column: Editorial Headline + Bio */}
        <div
          className={`lg:col-span-7 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-editorial-red font-semibold mb-4">
            01 / About Me
          </p>

          <h2 className="font-display uppercase text-editorial-text leading-[0.9] tracking-tight text-6xl sm:text-7xl md:text-8xl">
            HELLO, I&apos;M
            <br />
            RICHA KUMARI
            <br />
            <span className="text-editorial-red">VERMA</span>
          </h2>

          <div className="mt-7 max-w-xl space-y-4">
            <p
              className={`font-grotesk text-sm sm:text-base leading-relaxed ${
                isLight
                  ? "text-[#111111] font-medium"
                  : "text-[#F4F4F2]/80 font-light"
              }`}
            >
              I&apos;m a tech enthusiast and Frontend Developer passionate about
              turning clean ideas into responsive, interactive web experiences.
              I enjoy crafting sharp interfaces with React, JavaScript, HTML,
              and Tailwind CSS—while actively building full-stack projects using
              Node.js, Express, and MongoDB.
            </p>

            <p
              className={`font-grotesk text-sm sm:text-base leading-relaxed ${
                isLight
                  ? "text-[#111111]/85 font-medium"
                  : "text-[#F4F4F2]/65 font-light"
              }`}
            >
              Whether it&apos;s structuring scalable components in VS Code,
              version-controlling projects on GitHub, or experimenting with
              minimal editorial design, I focus on writing clean code that feels
              fast and intentional.
            </p>
          </div>

          {/* Minimal Editorial Highlights Strip */}
          <div className="mt-9 pt-6 border-t border-editorial-border/20 grid grid-cols-3 gap-4 max-w-lg">
            <div>
              <span className="block font-display text-2xl sm:text-3xl text-editorial-red tracking-wide">
                FRONTEND
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-editorial-muted font-medium">
                React &amp; UI
              </span>
            </div>
            <div>
              <span className="block font-display text-2xl sm:text-3xl text-editorial-text tracking-wide">
                MERN
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-editorial-muted font-medium">
                Full-Stack
              </span>
            </div>
            <div>
              <span className="block font-display text-2xl sm:text-3xl text-editorial-text tracking-wide">
                CLEAN
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-editorial-muted font-medium">
                Design Eye
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Signature Red Circle + Overlapping Portrait Cutout */}
        <div
          className={`lg:col-span-5 flex items-center justify-center transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative w-[290px] h-[360px] sm:w-[360px] sm:h-[440px] flex items-end justify-center">
            {/* Solid Editorial Red Circle Behind Portrait */}
            <div
              style={{
                transform: `translate3d(${-tilt.x * 0.6}px, ${-tilt.y * 0.6}px, 0)`,
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[310px] sm:h-[310px] rounded-full bg-editorial-red shadow-[0_20px_50px_rgba(227,38,38,0.28)] transition-transform duration-300 ease-out z-0"
            />

            {/* Subtle Outer Ring Accent */}
            <div
              style={{
                transform: `translate3d(${-tilt.x * 0.3}px, ${-tilt.y * 0.3}px, 0)`,
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[285px] h-[285px] sm:w-[350px] sm:h-[350px] rounded-full border border-editorial-border/15 transition-transform duration-300 ease-out z-0 pointer-events-none"
            />

            {/* Overlapping Portrait Cutout */}
            <div
              style={{
                transform: `translate3d(${tilt.x * 0.7}px, ${tilt.y * 0.45}px, 0)`,
              }}
              className="relative z-10 h-full w-full flex items-end justify-center transition-transform duration-300 ease-out pointer-events-none"
            >
              {imgStage < 2 ? (
                <img
                  src={imgSrc}
                  alt="Richa Kumari Verma portrait"
                  onError={() => setImgStage((prev) => prev + 1)}
                  className="h-[92%] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
                />
              ) : (
                <div className="h-[75%] w-[230px] border border-editorial-border/20 bg-editorial-surface/80 flex items-center justify-center text-center px-4">
                  <span className="text-xs text-editorial-muted">
                    Add <code className="text-editorial-red">about-portrait.png</code> in <code className="text-editorial-red">client/public/</code>
                  </span>
                </div>
              )}
            </div>

            {/* Minimal Editorial Tag */}
            <div className="liquid-glass absolute -bottom-3 right-2 sm:right-4 z-20 px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-editorial-text font-medium">
              Tech Enthusiast
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}