import { useState } from "react";
import useInView from "../hooks/useInView";
import educationData from "../data/education";

export default function Education({ theme }) {
  const [sectionRef, isVisible] = useInView(0.18);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  // 0 = try /education-portrait.png, 1 = fallback /hero-portrait.png, 2 = placeholder
  const [imgStage, setImgStage] = useState(0);

  const isLight = theme === "light";

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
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
      className="relative min-h-screen w-full flex items-center px-6 sm:px-12 py-24 sm:py-32 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
        {/* Left Column: Signature Red Circle + Portrait Cutout (Mirrored from About) */}
        <div
          className={`order-2 lg:order-1 lg:col-span-5 flex items-center justify-center transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative w-[290px] h-[360px] sm:w-[360px] sm:h-[440px] flex items-end justify-center">
            {/* Solid Editorial Red Circle */}
            <div
              style={{
                transform: `translate3d(${-tilt.x * 0.6}px, ${-tilt.y * 0.6}px, 0)`,
              }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full bg-editorial-red shadow-[0_20px_50px_rgba(227,38,38,0.28)] transition-transform duration-300 ease-out z-0"
            />

            {/* Subtle Outer Editorial Ring */}
            <div
              style={{
                transform: `translate3d(${-tilt.x * 0.3}px, ${-tilt.y * 0.3}px, 0)`,
              }}
              className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[295px] h-[295px] sm:w-[355px] sm:h-[355px] rounded-full border border-editorial-border/15 transition-transform duration-300 ease-out z-0 pointer-events-none"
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
                  alt="Richa Kumari Verma"
                  onError={() => setImgStage((prev) => prev + 1)}
                  className="h-[92%] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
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
            <div className="liquid-glass absolute -bottom-3 left-2 sm:left-4 z-20 px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-editorial-text font-semibold">
              9.37 CGPA • CSE
            </div>
          </div>
        </div>

        {/* Right Column: MY EDUCATION Heading + Academic Timeline */}
        <div
          className={`order-1 lg:order-2 lg:col-span-7 transition-all duration-700 ease-out ${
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

          {/* Editorial Education Entries */}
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