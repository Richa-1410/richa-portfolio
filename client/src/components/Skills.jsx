import { useEffect, useState } from "react";
import useInView from "../hooks/useInView";
import skillsData, { skillCategories } from "../data/skills";

export default function Skills({ theme }) {
  // triggerOnce = false -> har baar scroll karke ya navbar se aane par icons udd kar assemble honge
  const [sectionRef, isVisible] = useInView(0.15, false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [replayPulse, setReplayPulse] = useState(false);

  const isLight = theme === "light";

  // Agar user navbar mein SKILLS link click kare toh animation cleanly replay ho
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#skills") {
        setReplayPulse(true);
        setTimeout(() => setReplayPulse(false), 80);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const assembled = isVisible && !replayPulse;

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center px-6 sm:px-12 pt-32 sm:pt-36 pb-24 scroll-mt-10 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Editorial Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 transition-all duration-700 ease-out ${
            assembled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-editorial-red font-semibold mb-4">
              03 / Tech Stack
            </p>
            <h2 className="font-display uppercase text-editorial-text leading-[0.9] tracking-tight text-6xl sm:text-7xl md:text-8xl">
              TOOLS &amp;
              <br />
              <span className="text-editorial-red">TECHNOLOGIES</span>
            </h2>
          </div>

          <p
            className={`max-w-md font-grotesk text-xs sm:text-sm leading-relaxed ${
              isLight
                ? "text-[#111111]/90 font-medium"
                : "text-[#F4F4F2]/75 font-light"
            }`}
          >
            I actively use and am proficient in{" "}
            <span className="text-editorial-red font-medium">
              React.js, JavaScript, Tailwind CSS, HTML5, CSS3, Node.js,
              Express.js, MongoDB, C++, and Python
            </span>{" "}
            — along with VS Code and GitHub to build clean, reliable web
            applications.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className={`flex flex-wrap items-center gap-2.5 sm:gap-3 mb-14 transition-all duration-700 delay-100 ease-out ${
            assembled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {skillCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-1.5 rounded-full text-[11px] sm:text-xs tracking-[0.18em] uppercase font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-editorial-red text-white shadow-[0_6px_20px_rgba(227,38,38,0.35)]"
                    : "liquid-glass text-editorial-text hover:text-editorial-red"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Scattered Fly-In & Assemble Stage */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 py-6 min-h-[280px]">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.id}
              style={{
                transform: assembled
                  ? "translate3d(0, 0, 0) rotate(0deg) scale(1)"
                  : `translate3d(${skill.enterFrom.x}px, ${skill.enterFrom.y}px, 0) rotate(${skill.enterFrom.rotate}deg) scale(0.55)`,
                opacity: assembled ? 1 : 0,
                transitionProperty: "transform, opacity",
                transitionDuration: assembled ? "850ms" : "220ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: assembled ? `${index * 65}ms` : "0ms",
              }}
              className={`${skill.offsetY} will-change-transform`}
            >
              {/* Inner Floating Wrapper (independent of fly-in transform) */}
              <div
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                style={{ animationDelay: skill.delay }}
                className={`float-card ${skill.floatClass} group flex flex-col items-center gap-2.5 cursor-pointer`}
              >
                <div className="liquid-glass-icon relative w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-[20px] flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-110">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 top-0.5 h-4 rounded-full bg-gradient-to-b from-white/30 to-transparent opacity-70"
                  />

                  <img
                    src={skill.icon}
                    alt={skill.name}
                    loading="lazy"
                    className={`relative z-10 w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105 ${
                      skill.invertOnDark && !isLight ? "invert" : ""
                    }`}
                  />
                </div>

                <span
                  className={`font-grotesk text-[10px] sm:text-[11px] tracking-[0.14em] uppercase font-medium transition-colors group-hover:text-editorial-red ${
                    isLight ? "text-[#111111]/85" : "text-[#F4F4F2]/75"
                  }`}
                >
                  {skill.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Live Editorial Inspector Bar */}
        <div className="mt-12 pt-5 border-t border-editorial-border/20 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-grotesk">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-editorial-red" />
            <span className="uppercase tracking-[0.18em] text-[11px] text-editorial-muted font-semibold">
              {hoveredSkill ? hoveredSkill.category : "Core Skills"}
            </span>
          </div>

          <p
            className={`transition-colors ${
              isLight
                ? "text-[#111111] font-semibold"
                : "text-[#F4F4F2]/85 font-normal"
            }`}
          >
            {hoveredSkill
              ? `${hoveredSkill.name} — ${hoveredSkill.tagline}`
              : `${filteredSkills.length} core technologies in active workflow.`}
          </p>
        </div>
      </div>
    </section>
  );
}