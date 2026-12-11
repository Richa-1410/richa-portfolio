import { useState } from "react";
import useInView from "../hooks/useInView";
import educationData from "../data/education";

export default function Education({ theme }) {
  const [sectionRef, isVisible] = useInView(0.18);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgStage, setImgStage] = useState(0);

  const isLight = theme === "light";

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const imgSrc =
    imgStage === 0 ? "/education-portrait.png" : "/hero-portrait.png";

  return (
    <section
      id="education"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex items-center px-6 sm:px-12 pt-32 sm:pt-36 pb-24 scroll-mt-10 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Circle locked strictly inside left box, overlapping portrait */}
        <div
          className={`order-2 lg:order-1 lg:col-span-5 flex items-center justify-center lg:justify-start transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative w-[300px] h-[360px] sm:w-[340px] sm:h-[410px] shrink-0">
            {/* Solid Editorial Red Circle (Positioned right behind shoulder/back, safely inside box) */}
            <div
              style={{
                left: "55px",
                bottom: "35px",
                transform: `translate3d(${-tilt.x * 0.5}px, ${-tilt.y * 0.5}px, 0)`,
              }}
              className="absolute w-[220px] h-[220px] sm:w-[255px] sm:h-[255px] rounded-full bg-editorial-red shadow-[0_20px_45px_rgba(227,38,38,0.28)] transition-transform duration-300 ease-out z-0 pointer-events-none"
            />

            {/* Subtle Outer Editorial Ring */}
            <div
              style={{
                left: "40px",
                bottom: "20px",
                transform: `translate3d(${-tilt.x * 0.25}px, ${-tilt.y * 0.25}px, 0)`,
              }}
              className="absolute w-[250px] h-[250px] sm:w-[285px] sm:h-[285px] rounded-full border border-editorial-border/20 transition-transform duration-300 ease-out z-0 pointer-events-none"
            />

            {/* Portrait Cutout overlapping the left half of the red circle */}
            <div
              style={{
                left: "-10px",
                bottom: "0px",
                transform: `translate3d(${tilt.x * 0.6}px, ${tilt.y * 0.4}px, 0)`,
              }}
              className="absolute z-10 h-[92%] flex items-end pointer-events-none transition-transform duration-300 ease-out"
            >
              {imgStage < 2 ? (
                <img
                  src={imgSrc}
                  alt="Richa Kumari Verma"
                  onError={() => setImgStage((prev) => prev + 1)}
                  className="h-full w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
                />
              ) : (
                <div className="h-[75%] w-[230px] border border-editorial-border/20 bg-editorial-surface/80 flex items-center justify-center text-center px-4">
                  <span className="text-xs text-editorial-muted">
                    Add <code className="text-editorial-red">education-portrait.png</code> in{" "}
                    <code className="text-editorial-red">client/public/</code>
                  </span>
                </div>
              )}
            </div>

            {/* CGPA Highlight Pill */}
            <div className="liquid-glass absolute -bottom-3 left-0 z-20 px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-editorial-text font-semibold">
              9.37 CGPA • CSE
            </div>
          </div>
        </div>

        {/* Right Column: MY EDUCATION Heading + Academic Timeline */}
        <div
          className={`order-1 lg:order-2 lg:col-span-7 relative z-20 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-editorial-red font-semibold mb-4">
            02 / Academic Journey
          </p>

          <h2 className="font-display uppercase text-editorial-text leading-[0.9] tracking-tight text-6xl sm:text-7xl md:text-8xl mb-10">
            MY
            <br />
            <span className="text-editorial-red">EDUCATION</span>
          </h2>

          <div className="space-y-6">
            {educationData.map((item) => (
              <article
                key={item.id}
                className={`group relative pl-5 border-l-2 transition-all duration-300 ${
                  isLight
                    ? "border-[#111111]/25 hover:border-editorial-red"
                    : "border-white/20 hover:border-editorial-red"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-grotesk text-base sm:text-lg font-semibold text-editorial-text group-hover:text-editorial-red transition-colors">
                    {item.institution}
                  </h3>
                  <span
                    className={`text-[11px] sm:text-xs tracking-[0.14em] uppercase font-medium ${
                      isLight ? "text-[#111111]/75" : "text-editorial-muted"
                    }`}
                  >
                    ({item.period})
                  </span>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <span
                    className={`font-grotesk text-xs sm:text-sm font-medium ${
                      isLight ? "text-[#111111]" : "text-[#F4F4F2]/90"
                    }`}
                  >
                    {item.degree}
                  </span>

                  <span className="inline-flex items-center px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase bg-editorial-red text-white">
                    {item.score}
                  </span>
                </div>

                <p
                  className={`mt-2 font-grotesk text-xs sm:text-sm leading-relaxed ${
                    isLight
                      ? "text-[#111111]/85 font-medium"
                      : "text-[#F4F4F2]/70 font-light"
                  }`}
                >
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}